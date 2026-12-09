Add-Type -AssemblyName System.Drawing

function Test-MultiplyBlend {
    param(
        [string]$tilePath,
        [string]$bgHex,
        [float]$opacity,
        [string]$outputPath
    )

    $w = 900
    $h = 500
    $dest = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($dest)

    $bgColor = [System.Drawing.ColorTranslator]::FromHtml($bgHex)
    $g.Clear($bgColor)

    # Let's do pixel-by-pixel multiply blend: Result = Bg * (1 - opacity + opacity * (Tile / 255))
    $tile = [System.Drawing.Bitmap]::FromFile($tilePath)

    for ($y = 0; $y -lt $h; $y++) {
        for ($x = 0; $x -lt $w; $x++) {
            $tx = $x % $tile.Width
            $ty = $y % $tile.Height
            $tp = $tile.GetPixel($tx, $ty)

            if ($tp.A -gt 0) {
                # alpha factor
                $aFrac = ($tp.A / 255.0) * $opacity
                
                # multiply with background
                $r = [int]($bgColor.R * (1.0 - $aFrac * (1.0 - $tp.R / 255.0)))
                $gCol = [int]($bgColor.G * (1.0 - $aFrac * (1.0 - $tp.G / 255.0)))
                $b = [int]($bgColor.B * (1.0 - $aFrac * (1.0 - $tp.B / 255.0)))

                $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $r, $gCol, $b))
            }
        }
    }

    $dest.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $tile.Dispose()
    $g.Dispose()
    $dest.Dispose()
    Write-Output "Saved blend preview to $outputPath"
}

Test-MultiplyBlend -tilePath "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" -bgHex "#FFF6EB" -opacity 0.15 -outputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\blend_test_015.jpg"
Test-MultiplyBlend -tilePath "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" -bgHex "#FFF6EB" -opacity 0.08 -outputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\blend_test_008.jpg"
