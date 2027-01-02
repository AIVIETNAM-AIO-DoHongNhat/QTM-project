param([switch]$NoOpen)

$ErrorActionPreference = 'Stop'

if (!(Get-Command node.exe -ErrorAction SilentlyContinue) -or
    !(Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
    throw 'Hãy cài Node.js 22.12 trở lên kèm npm rồi mở lại PowerShell.'
}

if ([version](node.exe -p 'process.versions.node') -lt [version]'22.12.0') {
    throw 'Dự án cần Node.js 22.12 trở lên.'
}

Push-Location -LiteralPath $PSScriptRoot
try {
    if (!(Test-Path -LiteralPath 'node_modules\.bin\vite.cmd')) {
        Write-Host 'Đang cài các thư viện của dự án...'
        npm.cmd ci --include=dev
        if ($LASTEXITCODE -ne 0) {
            throw 'Cài thư viện thất bại. Hãy kiểm tra thông báo npm ở trên.'
        }
    }

    if ($NoOpen) {
        npm.cmd run dev
    } else {
        npm.cmd run dev -- --open
    }
    exit $LASTEXITCODE
} finally {
    Pop-Location
}
