{
  "metadata": {
    "descripcion": "Acceso a pases sin login. TODOS los usuarios (adultos y niños, con o sin teléfono) acceden mediante un token opaco en la URL. El teléfono y las siglas 'ig' son solo datos internos de contacto y NUNCA aparecen en la URL.",
    "reglas_acceso": {
      "token_url": "UUID v4 aleatorio e irrepetible para TODOS los usuarios. Único valor que viaja en la URL (ej: /pase/a3f9c1e2-...).",
      "telefono": "Dato interno de contacto, NUNCA se usa en la URL.",
      "siglas_ig": "Etiqueta interna para niños sin teléfono, NUNCA se usa en la URL.",
      "aislamiento": "Cada token es único; adivinarlo es inviable (2^122 combinaciones). Nadie puede ver el pase de otro."
    },
    "campos": {
      "id_interno": "identificador legible solo para el admin (no va en URL)",
      "token_url": "identificador público de acceso (va en la URL)",
      "telefono": "contacto interno (no va en URL)",
      "no_pase": "número de pases asignados"
    }
  },
  "usuarios": [
    {
      "id_interno": "alejandro_nochebuena",
      "nombre": "Alejandro Nochebuena de s.",
      "tipo": "adulto",
      "telefono": "7713297942",
      "no_pase": 4,
      "token_url": "f8753ede-048e-4c01-92e6-ced419ff5eba"
    },
    {
      "id_interno": "karla_julierta_hernandez",
      "nombre": "Karla Julierta Hernadez Reyes",
      "tipo": "adulto",
      "telefono": "7751875527",
      "no_pase": 4,
      "token_url": "c3fead53-ac15-4319-97d4-7e461efa2164"
    },
    {
      "id_interno": "alejandra_olivares",
      "nombre": "Alejandra Olivares Reyes",
      "tipo": "adulto",
      "telefono": "7711844583",
      "no_pase": 3,
      "token_url": "aa527a7c-d984-467c-b4fc-af320a1b4cfc"
    },
    {
      "id_interno": "leonardo_rodriguez",
      "nombre": "Leonardo Rodriguez Medecigo",
      "tipo": "adulto",
      "telefono": "7712029094",
      "no_pase": 1,
      "token_url": "42103b09-8faa-415b-9e99-2f9b74985005"
    },
    {
      "id_interno": "lloydie_castillo",
      "nombre": "Lloydie Castillo Medecigo",
      "tipo": "adulto",
      "telefono": "7712000240",
      "no_pase": 5,
      "token_url": "9cdb8afe-5d3b-4e06-aeac-676186368587"
    },
    {
      "id_interno": "nicolas_diaz",
      "nombre": "Nicolas Diaz",
      "tipo": "adulto",
      "telefono": "7711403469",
      "no_pase": 1,
      "token_url": "dbafebf6-4026-4da8-b03a-6a6070ab25a7"
    },
    {
      "id_interno": "bertha_hernandez",
      "nombre": "BERTHA HERNANDEZ SONI",
      "tipo": "adulto",
      "telefono": "7711242124",
      "no_pase": 4,
      "token_url": "dde38f1d-dcb4-4616-bff5-0ae49a4f2620"
    },
    {
      "id_interno": "karla_jazmin_morales",
      "nombre": "KARLA JAZMIN MORALES N.",
      "tipo": "adulto",
      "telefono": "7713572202",
      "no_pase": 1,
      "token_url": "21f7a2f8-6efb-4e97-94f3-8cc8d67c515e"
    },
    {
      "id_interno": "luisa_morales",
      "nombre": "LUISA MORALES N",
      "tipo": "adulto",
      "telefono": "7713503975",
      "no_pase": 4,
      "token_url": "c580e65e-690f-4d09-82d4-2ae6614e97ab"
    },
    {
      "id_interno": "crisantos_morales",
      "nombre": "CRISANTOS MORALES LEON",
      "tipo": "adulto",
      "telefono": "7711046517",
      "no_pase": 2,
      "token_url": "8dc8efdc-7593-40dd-a8a8-54e2d38100b0"
    },
    {
      "id_interno": "gaby_morales",
      "nombre": "GABY MORALES NOCHEBUENA",
      "tipo": "adulto",
      "telefono": "7971088076",
      "no_pase": 4,
      "token_url": "d5b77dfe-bab3-4dc1-ba23-a82387601324"
    },
    {
      "id_interno": "amairany_morales",
      "nombre": "AMAIRANY MORALES",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 4,
      "token_url": "e330c37e-9616-4d0e-8560-2fef41137fcf"
    },
    {
      "id_interno": "karla_yunueh_orta",
      "nombre": "KARLA YUNUEH ORTA ARENAS",
      "tipo": "adulto",
      "telefono": "7712177875",
      "no_pase": 3,
      "token_url": "47c137c6-2713-46a8-be05-3669ae8dceea"
    },
    {
      "id_interno": "maestra_priscila_sanchez",
      "nombre": "MAESTRA PRISCILA SANCHEZ",
      "tipo": "adulto",
      "telefono": "7711956773",
      "no_pase": 2,
      "token_url": "0cf7533e-f4e5-4344-bff0-6fad8387847a"
    },
    {
      "id_interno": "ralph",
      "nombre": "RALPH",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "b772d31f-d1d7-4b43-ae3d-f5bd9998a9fa"
    },
    {
      "id_interno": "enrique",
      "nombre": "ENRIQUE",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "8293bea1-cccd-4fd5-9593-d58d2e074d06"
    },
    {
      "id_interno": "juan_carlos",
      "nombre": "JUAN CARLOS",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "8aed3200-ff86-4f83-abdb-9ec6b9c9638f"
    },
    {
      "id_interno": "diego_israel",
      "nombre": "DIEGO ISRAEL",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "70952f46-e3c1-44b1-91cd-0e21f4add320"
    },
    {
      "id_interno": "ado",
      "nombre": "ADO",
      "tipo": "adulto",
      "telefono": "7717025091",
      "no_pase": 4,
      "token_url": "2994f37d-9e31-42bc-959c-88f3a9d3fd95"
    },
    {
      "id_interno": "karla_gabriela",
      "nombre": "KARLA GABRIELA",
      "tipo": "adulto",
      "telefono": "7713516627",
      "no_pase": 2,
      "token_url": "da5def98-aef2-4df7-98c4-3a6197e48758"
    },
    {
      "id_interno": "angela",
      "nombre": "ANGELA",
      "tipo": "adulto",
      "telefono": "7711872245",
      "no_pase": 1,
      "token_url": "67e0b37d-74e7-4bb7-b7fb-e226a1fde58b"
    },
    {
      "id_interno": "benilde",
      "nombre": "BENILDE",
      "tipo": "adulto",
      "telefono": "7711500195",
      "no_pase": 1,
      "token_url": "5b77b247-0ac0-45a5-a350-6e021b15ab52"
    },
    {
      "id_interno": "jocabed_jimenez",
      "nombre": "JOCABED JIMENEZ MARTINEZ",
      "tipo": "adulto",
      "telefono": "4384530516",
      "no_pase": 5,
      "token_url": "9ed6b9dd-26dc-49bc-b010-ef27cce887fa"
    },
    {
      "id_interno": "sr_joaquin_rangel",
      "nombre": "SR. JOAQUIN RANGEL",
      "tipo": "adulto",
      "telefono": "7712043894",
      "no_pase": 2,
      "token_url": "6004de3d-af28-4b19-a052-607af3ed02d0"
    },
    {
      "id_interno": "gabriela_garcia",
      "nombre": "GABRIELA GARCIA",
      "tipo": "adulto",
      "telefono": "7712032893",
      "no_pase": 2,
      "token_url": "da2cf330-8cec-4136-b7ef-20137ff2a9cf"
    },
    {
      "id_interno": "lic_albano_espinoza",
      "nombre": "LIC. ALBANO ESPINOZA ESCUDERO",
      "tipo": "adulto",
      "telefono": "7713648560",
      "no_pase": 4,
      "token_url": "0e380d3e-a6f2-4206-a915-b2316f586259"
    },
    {
      "id_interno": "isacc",
      "nombre": "ISACC",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 3,
      "token_url": "8c42547a-418f-41c1-b232-0f542065597f"
    },
    {
      "id_interno": "jenne",
      "nombre": "JENNE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f6884a0a-2192-4ae2-87d7-05cf3bf0def5"
    },
    {
      "id_interno": "hector",
      "nombre": "HECTOR",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "eed77cb6-c9d3-490f-a60b-32f32d00bf1b"
    },
    {
      "id_interno": "angelica",
      "nombre": "ANGELICA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "92d9a6c9-9655-42ea-bd16-5348c87b9eda"
    },
    {
      "id_interno": "damian",
      "nombre": "DAMIAN",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "291affe3-08f1-4a30-b7bc-3962d9e7ce87"
    },
    {
      "id_interno": "aylin",
      "nombre": "AYLIN",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "a837a055-dcc2-4c89-aead-d76da2269dbd"
    },
    {
      "id_interno": "fernanda",
      "nombre": "FERNANDA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "98187d75-f004-45f3-b762-a440fb846b2c"
    },
    {
      "id_interno": "hannia",
      "nombre": "HANNIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "0dbdb7b9-d6a1-4dd2-978a-edc44e9a16b5"
    },
    {
      "id_interno": "renee_simonet",
      "nombre": "RENEE SIMONET",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "203cc051-d17c-4ce5-96ed-bcefc790459b"
    },
    {
      "id_interno": "salvador",
      "nombre": "SALVADOR",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "3b9f9f3f-6cb1-413e-a785-bab82261d153"
    },
    {
      "id_interno": "ana_julia",
      "nombre": "ANA JULIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "aa7b4c2b-e066-4699-9d5b-0addac2ce5ff"
    },
    {
      "id_interno": "jatziry",
      "nombre": "JATZIRY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "68b92aa7-6f5f-4acf-a2bb-e38df56b8454"
    },
    {
      "id_interno": "fernando_lara",
      "nombre": "FERNANDO LARA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "6ef6133d-e4f1-4d2a-b621-f82e1fabfe11"
    },
    {
      "id_interno": "rigoberto",
      "nombre": "RIGOBERTO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "1cec7f45-e855-4d28-aa5b-84d52810e68f"
    },
    {
      "id_interno": "melany",
      "nombre": "MELANY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "ac1b2552-6c53-4e88-aa39-97d17a085af0"
    },
    {
      "id_interno": "jose_angel",
      "nombre": "JOSE ANGEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "689a5613-bac7-479e-92ba-b3a7e2e66f29"
    },
    {
      "id_interno": "fatima_rojas",
      "nombre": "FATIMA ROJAS",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "9e677e35-d6b7-4c6c-a4bc-8ee3781c94d7"
    },
    {
      "id_interno": "arturo",
      "nombre": "ARTURO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "3a41164b-b500-40fe-b008-7ebdc0c71338"
    },
    {
      "id_interno": "alan_armando",
      "nombre": "ALAN ARMANDO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "1548c250-2d28-4c02-ab71-b15201992090"
    },
    {
      "id_interno": "naomi_iglesia",
      "nombre": "NAOMI IGLESIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "75b65d7e-6a82-484a-826d-f76f63afdb72"
    },
    {
      "id_interno": "sofia_salon",
      "nombre": "SOFIA SALON",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e0bfa78d-626a-47d3-983a-1d2f89f1c63a"
    },
    {
      "id_interno": "angel_hno",
      "nombre": "ANGEL HNO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "8b85a1e0-c294-4539-8b3d-d014f512a4f5"
    },
    {
      "id_interno": "salma",
      "nombre": "SALMA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "bdef5cc7-765f-413c-8a16-57d85f62e8e6"
    },
    {
      "id_interno": "angel_emmanuel",
      "nombre": "ANGEL EMMANUEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "5258e19d-a642-4317-938f-e5656e2d5ab9"
    },
    {
      "id_interno": "tristan",
      "nombre": "TRISTAN",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a1beec5d-b18e-4452-9fec-8037eccc5013"
    },
    {
      "id_interno": "danna",
      "nombre": "DANNA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "989f6398-3393-46cb-bd44-ee6d2e381a21"
    },
    {
      "id_interno": "camila",
      "nombre": "CAMILA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b1af42f7-186d-440b-b9da-ede7d2eeb28d"
    },
    {
      "id_interno": "catalina",
      "nombre": "CATALINA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "88d0355c-eff4-4183-9eb8-29ea5e3fc4e3"
    },
    {
      "id_interno": "xochitl",
      "nombre": "XOCHITL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b544675b-8c71-4a38-8706-b2b41d17fd0f"
    },
    {
      "id_interno": "zabdiel",
      "nombre": "ZABDIEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "55e183a3-90bd-47d0-a099-32b338c132fc"
    },
    {
      "id_interno": "octavio",
      "nombre": "OCTAVIO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d2d4461b-7d0c-4fc6-ba3f-d73e6e7499e9"
    },
    {
      "id_interno": "juliete",
      "nombre": "JULIETE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "9904c44d-321e-4812-ab48-eabf34a4a137"
    },
    {
      "id_interno": "selena",
      "nombre": "SELENA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e28d5845-bf17-4535-b8d8-2547d684fa8b"
    },
    {
      "id_interno": "grecia",
      "nombre": "GRECIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "73600f8f-ac9a-4035-a945-5fccd3bebfb2"
    },
    {
      "id_interno": "bianca",
      "nombre": "BIANCA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e3d6f213-390d-42bc-ba1d-b751c018d9cd"
    },
    {
      "id_interno": "miguel_sinfonica",
      "nombre": "MIGUEL SINFONICA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b14bb5f8-2cb0-4b64-882b-36cf680c27ff"
    },
    {
      "id_interno": "carolina",
      "nombre": "CAROLINA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d65f5e47-426b-4a59-9442-649f431271ed"
    },
    {
      "id_interno": "david",
      "nombre": "DAVID",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "1f407227-93d1-45c9-8ce0-3717b5dd7f3b"
    },
    {
      "id_interno": "mabel",
      "nombre": "MABEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "2cb8b743-0826-4ab4-ab59-61c19f9cd6d2"
    },
    {
      "id_interno": "fernando",
      "nombre": "FERNANDO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "fe0617b5-d744-4e08-ae17-d7487be4a85c"
    },
    {
      "id_interno": "sofia_caro",
      "nombre": "SOFIA CARO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d35bfb98-bb22-4787-97f0-068f78dd043c"
    },
    {
      "id_interno": "danitza",
      "nombre": "DANITZA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "3baa3599-7e5b-4bcc-9e46-f2379c79312d"
    },
    {
      "id_interno": "kevin_uriel",
      "nombre": "KEVIN URIEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "709091d3-f6b7-483d-a3b5-dabd20e5a404"
    },
    {
      "id_interno": "aly",
      "nombre": "ALY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "69363de8-c470-4d91-bf81-32191a36a892"
    },
    {
      "id_interno": "karol",
      "nombre": "KAROL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e0d8cce9-7b36-4e2f-94cf-9ff31f7619b4"
    },
    {
      "id_interno": "santiago_riv",
      "nombre": "SANTIAGO RIV",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "6808936d-5363-4c98-9ced-74e067fd8e7e"
    },
    {
      "id_interno": "benja",
      "nombre": "BENJA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "86ededd7-5949-4731-8703-d0f7241c3a35"
    },
    {
      "id_interno": "esmeralda",
      "nombre": "ESMERALDA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "0864e916-0ed2-4b52-a7da-f801abd9f881"
    },
    {
      "id_interno": "marlon",
      "nombre": "MARLON",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "93d2115c-5171-4d1b-b1f3-d0432d74c91c"
    },
    {
      "id_interno": "lore",
      "nombre": "LORE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "baf0b8a2-3648-4d4e-ae0a-3377f7500761"
    },
    {
      "id_interno": "dulce",
      "nombre": "DULCE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "030a1ffa-f895-4a6f-aaa4-b2cc96cc170c"
    },
    {
      "id_interno": "osmara",
      "nombre": "OSMARA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "1074b54c-5a3a-4cad-833f-22665fe38a48"
    },
    {
      "id_interno": "suly",
      "nombre": "SULY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "773da4e3-601d-4d16-b1aa-9978f8da3fe5"
    },
    {
      "id_interno": "valeria",
      "nombre": "VALERIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 3,
      "token_url": "1d0688be-1cd8-4a2b-a0ad-815a59afc013"
    }
  ]
}
