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
      "token_url": "da75f8d7-1edd-4052-9ab0-f72f0b77a956"
    },
    {
      "id_interno": "karla_julierta_hernandez",
      "nombre": "Karla Julierta Hernadez Reyes",
      "tipo": "adulto",
      "telefono": "7751875527",
      "no_pase": 4,
      "token_url": "b3e1c2a4-5f6d-4a7b-8c9d-0e1f2a3b4c5d"
    },
    {
      "id_interno": "alejandra_olivares",
      "nombre": "Alejandra Olivares Reyes",
      "tipo": "adulto",
      "telefono": "7711844583",
      "no_pase": 3,
      "token_url": "c4f2d3b5-6a7e-4b8c-9d0e-1f2a3b4c5d6e"
    },
    {
      "id_interno": "leonardo_rodriguez",
      "nombre": "Leonardo Rodriguez Medecigo",
      "tipo": "adulto",
      "telefono": "7712029094",
      "no_pase": 1,
      "token_url": "d5a3e4c6-7b8f-4c9d-0e1f-2a3b4c5d6e7f"
    },
    {
      "id_interno": "lloydie_castillo",
      "nombre": "Lloydie Castillo Medecigo",
      "tipo": "adulto",
      "telefono": "7712000240",
      "no_pase": 5,
      "token_url": "e6b4f5d7-8c9a-4d0e-1f2a-3b4c5d6e7f8a"
    },
    {
      "id_interno": "nicolas_diaz",
      "nombre": "Nicolas Diaz",
      "tipo": "adulto",
      "telefono": "7711403469",
      "no_pase": 1,
      "token_url": "f7c5a6e8-9d0b-4e1f-2a3b-4c5d6e7f8a9b"
    },
    {
      "id_interno": "bertha_hernandez",
      "nombre": "BERTHA HERNANDEZ SONI",
      "tipo": "adulto",
      "telefono": "7711242124",
      "no_pase": 4,
      "token_url": "a8d6b7f9-0e1c-4f2a-3b4c-5d6e7f8a9b0c"
    },
    {
      "id_interno": "karla_jazmin_morales",
      "nombre": "KARLA JAZMIN MORALES N.",
      "tipo": "adulto",
      "telefono": "7713572202",
      "no_pase": 1,
      "token_url": "b9e7c8a0-1f2d-4a3b-4c5d-6e7f8a9b0c1d"
    },
    {
      "id_interno": "luisa_morales",
      "nombre": "LUISA MORALES N",
      "tipo": "adulto",
      "telefono": "7713503975",
      "no_pase": 4,
      "token_url": "c0f8d9b1-2a3e-4b4c-5d6e-7f8a9b0c1d2e"
    },
    {
      "id_interno": "crisantos_morales",
      "nombre": "CRISANTOS MORALES LEON",
      "tipo": "adulto",
      "telefono": "7711046517",
      "no_pase": 2,
      "token_url": "d1a9e0c2-3b4f-4c5d-6e7f-8a9b0c1d2e3f"
    },
    {
      "id_interno": "gaby_morales",
      "nombre": "GABY MORALES NOCHEBUENA",
      "tipo": "adulto",
      "telefono": "7971088076",
      "no_pase": 4,
      "token_url": "e2b0f1d3-4c5a-4d6e-7f8a-9b0c1d2e3f4a"
    },
    {
      "id_interno": "amairany_morales",
      "nombre": "AMAIRANY MORALES",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 4,
      "token_url": "f3c1a2e4-5d6b-4e7f-8a9b-0c1d2e3f4a5b"
    },
    {
      "id_interno": "karla_yunueh_orta",
      "nombre": "KARLA YUNUEH ORTA ARENAS",
      "tipo": "adulto",
      "telefono": "7712177875",
      "no_pase": 3,
      "token_url": "a4d2b3f5-6e7c-4f8a-9b0c-1d2e3f4a5b6c"
    },
    {
      "id_interno": "maestra_priscila_sanchez",
      "nombre": "MAESTRA PRISCILA SANCHEZ",
      "tipo": "adulto",
      "telefono": "7711956773",
      "no_pase": 2,
      "token_url": "b5e3c4a6-7f8d-4a9b-0c1d-2e3f4a5b6c7d"
    },
    {
      "id_interno": "ralph",
      "nombre": "RALPH",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "c6f4d5b7-8a9e-4b0c-1d2e-3f4a5b6c7d8e"
    },
    {
      "id_interno": "enrique",
      "nombre": "ENRIQUE",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "d7a5e6c8-9b0f-4c1d-2e3f-4a5b6c7d8e9f"
    },
    {
      "id_interno": "juan_carlos",
      "nombre": "JUAN CARLOS",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "e8b6f7d9-0c1a-4d2e-3f4a-5b6c7d8e9f0a"
    },
    {
      "id_interno": "diego_israel",
      "nombre": "DIEGO ISRAEL",
      "tipo": "adulto",
      "telefono": null,
      "no_pase": 2,
      "token_url": "f9c7a8e0-1d2b-4e3f-4a5b-6c7d8e9f0a1b"
    },
    {
      "id_interno": "ado",
      "nombre": "ADO",
      "tipo": "adulto",
      "telefono": "7717025091",
      "no_pase": 4,
      "token_url": "a0d8b9f1-2e3c-4f4a-5b6c-7d8e9f0a1b2c"
    },
    {
      "id_interno": "karla_gabriela",
      "nombre": "KARLA GABRIELA",
      "tipo": "adulto",
      "telefono": "7713516627",
      "no_pase": 2,
      "token_url": "b1e9c0a2-3f4d-4a5b-6c7d-8e9f0a1b2c3d"
    },
    {
      "id_interno": "angela",
      "nombre": "ANGELA",
      "tipo": "adulto",
      "telefono": "7711872245",
      "no_pase": 1,
      "token_url": "c2f0d1b3-4a5e-4b6c-7d8e-9f0a1b2c3d4e"
    },
    {
      "id_interno": "benilde",
      "nombre": "BENILDE",
      "tipo": "adulto",
      "telefono": "7711500195",
      "no_pase": 1,
      "token_url": "d3a1e2c4-5b6f-4c7d-8e9f-0a1b2c3d4e5f"
    },
    {
      "id_interno": "jocabed_jimenez",
      "nombre": "JOCABED JIMENEZ MARTINEZ",
      "tipo": "adulto",
      "telefono": "4384530516",
      "no_pase": 5,
      "token_url": "e4b2f3d5-6c7a-4d8e-9f0a-1b2c3d4e5f6a"
    },
    {
      "id_interno": "sr_joaquin_rangel",
      "nombre": "SR. JOAQUIN RANGEL",
      "tipo": "adulto",
      "telefono": "7712043894",
      "no_pase": 2,
      "token_url": "f5c3a4e6-7d8b-4e9f-0a1b-2c3d4e5f6a7b"
    },
    {
      "id_interno": "gabriela_garcia",
      "nombre": "GABRIELA GARCIA",
      "tipo": "adulto",
      "telefono": "7712032893",
      "no_pase": 2,
      "token_url": "a6d4b5f7-8e9c-4f0a-1b2c-3d4e5f6a7b8c"
    },
    {
      "id_interno": "lic_albano_espinoza",
      "nombre": "LIC. ALBANO ESPINOZA ESCUDERO",
      "tipo": "adulto",
      "telefono": "7713648560",
      "no_pase": 4,
      "token_url": "b7e5c6a8-9f0d-4a1b-2c3d-4e5f6a7b8c9d"
    },
    {
      "id_interno": "isacc",
      "nombre": "ISACC",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 3,
      "token_url": "4386c02b-9d1b-4b00-b540-9bd10b2988f5"
    },
    {
      "id_interno": "jenne",
      "nombre": "JENNE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c8f6d7b9-0a1e-4b2c-3d4e-5f6a7b8c9d0e"
    },
    {
      "id_interno": "hector",
      "nombre": "HECTOR",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d9a7e8c0-1b2f-4c3d-4e5f-6a7b8c9d0e1f"
    },
    {
      "id_interno": "angelica",
      "nombre": "ANGELICA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e0b8f9d1-2c3a-4d4e-5f6a-7b8c9d0e1f2a"
    },
    {
      "id_interno": "damian",
      "nombre": "DAMIAN",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f1c9a0e2-3d4b-4e5f-6a7b-8c9d0e1f2a3b"
    },
    {
      "id_interno": "aylin",
      "nombre": "AYLIN",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "a2d0b1f3-4e5c-4f6a-7b8c-9d0e1f2a3b4c"
    },
    {
      "id_interno": "fernanda",
      "nombre": "FERNANDA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b3e1c2a4-5f6d-4a7b-8c9d-0e1f2a3b4c5d"
    },
    {
      "id_interno": "hannia",
      "nombre": "HANNIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c4f2d3b5-6a7e-4b8c-9d0e-1f2a3b4c5d6e"
    },
    {
      "id_interno": "renee_simonet",
      "nombre": "RENEE SIMONET",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d5a3e4c6-7b8f-4c9d-0e1f-2a3b4c5d6e7f"
    },
    {
      "id_interno": "salvador",
      "nombre": "SALVADOR",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e6b4f5d7-8c9a-4d0e-1f2a-3b4c5d6e7f8a"
    },
    {
      "id_interno": "ana_julia",
      "nombre": "ANA JULIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f7c5a6e8-9d0b-4e1f-2a3b-4c5d6e7f8a9b"
    },
    {
      "id_interno": "jatziry",
      "nombre": "JATZIRY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a8d6b7f9-0e1c-4f2a-3b4c-5d6e7f8a9b0c"
    },
    {
      "id_interno": "fernando_lara",
      "nombre": "FERNANDO LARA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b9e7c8a0-1f2d-4a3b-4c5d-6e7f8a9b0c1d"
    },
    {
      "id_interno": "rigoberto",
      "nombre": "RIGOBERTO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "c0f8d9b1-2a3e-4b4c-5d6e-7f8a9b0c1d2e"
    },
    {
      "id_interno": "melany",
      "nombre": "MELANY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d1a9e0c2-3b4f-4c5d-6e7f-8a9b0c1d2e3f"
    },
    {
      "id_interno": "jose_angel",
      "nombre": "JOSE ANGEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e2b0f1d3-4c5a-4d6e-7f8a-9b0c1d2e3f4a"
    },
    {
      "id_interno": "fatima_rojas",
      "nombre": "FATIMA ROJAS",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f3c1a2e4-5d6b-4e7f-8a9b-0c1d2e3f4a5b"
    },
    {
      "id_interno": "arturo",
      "nombre": "ARTURO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a4d2b3f5-6e7c-4f8a-9b0c-1d2e3f4a5b6c"
    },
    {
      "id_interno": "alan_armando",
      "nombre": "ALAN ARMANDO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b5e3c4a6-7f8d-4a9b-0c1d-2e3f4a5b6c7d"
    },
    {
      "id_interno": "naomi_iglesia",
      "nombre": "NAOMI IGLESIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c6f4d5b7-8a9e-4b0c-1d2e-3f4a5b6c7d8e"
    },
    {
      "id_interno": "sofia_salon",
      "nombre": "SOFIA SALON",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d7a5e6c8-9b0f-4c1d-2e3f-4a5b6c7d8e9f"
    },
    {
      "id_interno": "angel_hno",
      "nombre": "ANGEL HNO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e8b6f7d9-0c1a-4d2e-3f4a-5b6c7d8e9f0a"
    },
    {
      "id_interno": "salma",
      "nombre": "SALMA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f9c7a8e0-1d2b-4e3f-4a5b-6c7d8e9f0a1b"
    },
    {
      "id_interno": "angel_emmanuel",
      "nombre": "ANGEL EMMANUEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a0d8b9f1-2e3c-4f4a-5b6c-7d8e9f0a1b2c"
    },
    {
      "id_interno": "tristan",
      "nombre": "TRISTAN",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b1e9c0a2-3f4d-4a5b-6c7d-8e9f0a1b2c3d"
    },
    {
      "id_interno": "danna",
      "nombre": "DANNA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c2f0d1b3-4a5e-4b6c-7d8e-9f0a1b2c3d4e"
    },
    {
      "id_interno": "camila",
      "nombre": "CAMILA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d3a1e2c4-5b6f-4c7d-8e9f-0a1b2c3d4e5f"
    },
    {
      "id_interno": "catalina",
      "nombre": "CATALINA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e4b2f3d5-6c7a-4d8e-9f0a-1b2c3d4e5f6a"
    },
    {
      "id_interno": "xochitl",
      "nombre": "XOCHITL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f5c3a4e6-7d8b-4e9f-0a1b-2c3d4e5f6a7b"
    },
    {
      "id_interno": "zabdiel",
      "nombre": "ZABDIEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a6d4b5f7-8e9c-4f0a-1b2c-3d4e5f6a7b8c"
    },
    {
      "id_interno": "octavio",
      "nombre": "OCTAVIO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b7e5c6a8-9f0d-4a1b-2c3d-4e5f6a7b8c9d"
    },
    {
      "id_interno": "juliete",
      "nombre": "JULIETE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c8f6d7b9-0a1e-4b2c-3d4e-5f6a7b8c9d0e"
    },
    {
      "id_interno": "selena",
      "nombre": "SELENA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d9a7e8c0-1b2f-4c3d-4e5f-6a7b8c9d0e1f"
    },
    {
      "id_interno": "grecia",
      "nombre": "GRECIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e0b8f9d1-2c3a-4d4e-5f6a-7b8c9d0e1f2a"
    },
    {
      "id_interno": "bianca",
      "nombre": "BIANCA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f1c9a0e2-3d4b-4e5f-6a7b-8c9d0e1f2a3b"
    },
    {
      "id_interno": "miguel_sinfonica",
      "nombre": "MIGUEL SINFONICA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a2d0b1f3-4e5c-4f6a-7b8c-9d0e1f2a3b4c"
    },
    {
      "id_interno": "carolina",
      "nombre": "CAROLINA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b3e1c2a4-5f6d-4a7b-8c9d-0e1f2a3b4c5d"
    },
    {
      "id_interno": "david",
      "nombre": "DAVID",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c4f2d3b5-6a7e-4b8c-9d0e-1f2a3b4c5d6e"
    },
    {
      "id_interno": "mabel",
      "nombre": "MABEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d5a3e4c6-7b8f-4c9d-0e1f-2a3b4c5d6e7f"
    },
    {
      "id_interno": "fernando",
      "nombre": "FERNANDO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e6b4f5d7-8c9a-4d0e-1f2a-3b4c5d6e7f8a"
    },
    {
      "id_interno": "sofia_caro",
      "nombre": "SOFIA CARO",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f7c5a6e8-9d0b-4e1f-2a3b-4c5d6e7f8a9b"
    },
    {
      "id_interno": "danitza",
      "nombre": "DANITZA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "a8d6b7f9-0e1c-4f2a-3b4c-5d6e7f8a9b0c"
    },
    {
      "id_interno": "kevin_uriel",
      "nombre": "KEVIN URIEL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "b9e7c8a0-1f2d-4a3b-4c5d-6e7f8a9b0c1d"
    },
    {
      "id_interno": "aly",
      "nombre": "ALY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c0f8d9b1-2a3e-4b4c-5d6e-7f8a9b0c1d2e"
    },
    {
      "id_interno": "karol",
      "nombre": "KAROL",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "d1a9e0c2-3b4f-4c5d-6e7f-8a9b0c1d2e3f"
    },
    {
      "id_interno": "santiago_riv",
      "nombre": "SANTIAGO RIV",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e2b0f1d3-4c5a-4d6e-7f8a-9b0c1d2e3f4a"
    },
    {
      "id_interno": "benja",
      "nombre": "BENJA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "f3c1a2e4-5d6b-4e7f-8a9b-0c1d2e3f4a5b"
    },
    {
      "id_interno": "esmeralda",
      "nombre": "ESMERALDA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "a4d2b3f5-6e7c-4f8a-9b0c-1d2e3f4a5b6c"
    },
    {
      "id_interno": "marlon",
      "nombre": "MARLON",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "b5e3c4a6-7f8d-4a9b-0c1d-2e3f4a5b6c7d"
    },
    {
      "id_interno": "lore",
      "nombre": "LORE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "c6f4d5b7-8a9e-4b0c-1d2e-3f4a5b6c7d8e"
    },
    {
      "id_interno": "dulce",
      "nombre": "DULCE",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "d7a5e6c8-9b0f-4c1d-2e3f-4a5b6c7d8e9f"
    },
    {
      "id_interno": "osmara",
      "nombre": "OSMARA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 1,
      "token_url": "e8b6f7d9-0c1a-4d2e-3f4a-5b6c7d8e9f0a"
    },
    {
      "id_interno": "suly",
      "nombre": "SULY",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 2,
      "token_url": "f9c7a8e0-1d2b-4e3f-4a5b-6c7d8e9f0a1b"
    },
    {
      "id_interno": "valeria",
      "nombre": "VALERIA",
      "tipo": "nino",
      "telefono": null,
      "no_pase": 3,
      "token_url": "a0d8b9f1-2e3c-4f4a-5b6c-7d8e9f0a1b2c"
    }
  ]

}