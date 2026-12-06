$ErrorActionPreference = 'Stop'

Push-Location -LiteralPath $PSScriptRoot
try {
    $node = Get-Command node.exe -ErrorAction SilentlyContinue
    $npm = Get-Command npm.cmd -ErrorAction SilentlyContinue
    if (-not $node -or -not $npm) {
        throw 'Install Node.js 22 LTS or later from https://nodejs.org, then double-click Run-KAAM-SETU.bat again.'
    }

    $nodeVersion = & $node.Source -p "process.versions.node"
    if ($LASTEXITCODE -ne 0) {
        throw 'Could not read the installed Node.js version.'
    }
    $version = [version]($nodeVersion -replace '-.*$', '')
    if (-not (($version.Major -eq 20 -and $version.Minor -ge 19) -or
              ($version.Major -eq 22 -and $version.Minor -ge 12) -or
              $version.Major -gt 22)) {
        throw "Node.js $nodeVersion is unsupported. Use Node.js 20.19+, 22.12+, or a newer supported version."
    }

    $lockHash = (Get-FileHash -LiteralPath 'package-lock.json' -Algorithm SHA256).Hash
    $signature = "$nodeVersion-$lockHash"
    $marker = 'node_modules\.kaam-setu-setup'
    $vite = 'node_modules\.bin\vite.cmd'
    if (-not (Test-Path -LiteralPath $vite -PathType Leaf) -or
        -not (Test-Path -LiteralPath $marker -PathType Leaf) -or
        (Get-Content -LiteralPath $marker -Raw).Trim() -ne $signature) {
        Write-Host 'Installing dependencies from package-lock.json...'
        & $npm.Source ci --include=dev --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) {
            throw "Dependency installation failed (exit $LASTEXITCODE). Check your internet connection and the npm output above, then retry."
        }
        Set-Content -LiteralPath $marker -Value $signature -Encoding ASCII
    }

    Write-Host 'Starting KAAM-SETU. Press Ctrl+C in this window to stop the server.'
    & $npm.Source run dev -- --host 127.0.0.1 --open
    exit $LASTEXITCODE
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
} finally {
    Pop-Location
}
