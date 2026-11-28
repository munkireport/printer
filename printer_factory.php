<?php

/** @var \Illuminate\Database\Eloquent\Factory $factory */
$factory->define(Printer_model::class, function (Faker\Generator $faker) {
    return [
        'name' => $faker->randomElement(['Office Laser', 'Lab Inkjet', 'Demo Printer']),
        'ppd' => '',
        'driver_version' => $faker->numerify('#.#.#'),
        'url' => 'ipp://printer.example.invalid/ipp/print',
        'default_set' => $faker->randomElement(['True', 'False']),
        'printer_status' => 'idle',
        'printer_sharing' => 'False',
        'fax_support' => 'False',
        'scanner' => 'False',
        'shared' => 'False',
        'accepting' => 'True',
        'est_job_count' => $faker->numberBetween(0, 5),
        'creation_date' => $faker->date(),
        'state_time' => $faker->dateTimeBetween('-1 year')->format('U'),
        'config_time' => $faker->dateTimeBetween('-1 year')->format('U'),
        'cups_filters' => json_encode([]),
        'cupsversion' => '2.3.4',
        'ppdfileversion' => '1.0',
        'printer_utility' => '',
        'printer_utility_version' => '',
        'printercommands' => json_encode([]),
        'queue_name' => 'demo_printer',
        'model_make' => 'Generic PostScript Printer',
        'auth_info_required' => 'False',
        'location' => 'Office',
        'state_reasons' => json_encode([]),
    ];
});
