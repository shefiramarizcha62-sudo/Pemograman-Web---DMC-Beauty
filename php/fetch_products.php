<?php
$products = [
    [
        "name" => "D’Marr Miracle series",
        "price" => 6250000,
        "image" => "../LOGO/gambar_php_1.jpg",
        "alt" => "D'MARR MIRACLE"
    ],
    [
        "name" => "D’Marr Niacin Series",
        "price" => 3290000,
        "image" => "../LOGO/gambar_php_2.jpg",
        "alt" => "D'MARR SKIN"
    ],
    [
        "name" => "D’Marr Secret Series",
        "price" => 4550000,
        "image" => "../LOGO/gambar_php_3.jpg",
        "alt" => "D'MARR SKIN"
    ]
];

header('Content-Type: application/json');
echo json_encode($products);
?>
