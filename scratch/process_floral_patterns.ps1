Add-Type -AssemblyName System.Drawing

function Convert-ToTransparentPattern {
    param(
        [string]$inputPath,
        [string]$outputPath,
        [int]$bgLumThreshold = 246
    )

    $src = [System.Drawing.Bitmap]::FromFile($inputPath)
    $w = $src.Width
    $h = $src.Height
    $dest = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

    for ($y = 0; $y -lt $h; $y++) {
        for ($x = 0; $x -lt $w; $x++) {
            $p = $src.GetPixel($x, $y)
            $lum = [int](0.299 * $p.R + 0.587 * $p.G + 0.114 * $p.B)

            if ($lum -ge $bgLumThreshold) {
                $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
            } else {
                $diff = $bgLumThreshold - $lum
                $alpha = [Math]::Min(255, [int]($diff * 2.8))
                
                # Warm shadow tone (subtle sepia/umber)
                $r = [Math]::Max(0, [int]($p.R * 0.45))
                $g = [Math]::Max(0, [int]($p.G * 0.40))
                $b = [Math]::Max(0, [int]($p.B * 0.35))
                
                $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($alpha, $r, $g, $b))
            }
        }
    }

    $dest.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $src.Dispose()
    $dest.Dispose()
    Write-Output "Saved transparent pattern: $outputPath"
}

Convert-ToTransparentPattern -inputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\floral_relief_pattern_1793347071664.jpg" -outputPath "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" -bgLumThreshold 244
Convert-ToTransparentPattern -inputPath "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\delicate_floral_pattern_1793347094091.jpg" -outputPath "c:\yellow-planners-fe\public\images\floral-vines-pattern-transparent.png" -bgLumThreshold 244

Copy-Item "c:\yellow-planners-fe\public\images\floral-lotus-pattern-transparent.png" "c:\yellow-planners-fe\src\assets\floral-lotus-pattern-transparent.png"
Copy-Item "c:\yellow-planners-fe\public\images\floral-vines-pattern-transparent.png" "c:\yellow-planners-fe\src\assets\floral-vines-pattern-transparent.png"

# Copy original high-res opaque versions as well
Copy-Item "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\floral_relief_pattern_1793347071664.jpg" "c:\yellow-planners-fe\public\images\floral-lotus-pattern.jpg"
Copy-Item "C:\Users\DELL\.gemini\antigravity-ide\brain\e3b09755-94c8-4fb5-b664-13d49b31a9c8\delicate_floral_pattern_1793347094091.jpg" "c:\yellow-planners-fe\public\images\floral-vines-pattern.jpg"
