const regions = Object.freeze([
  {
    "name": "Mexico",
    "code": "MX",
    "group": "Mexico",
    "notes": ""
  },
  {
    "name": "Honduras",
    "code": "HN",
    "group": "Central America",
    "notes": "",
    "inatAliases": [
      "Republica de Honduras"
    ]
  },
  {
    "name": "El Salvador",
    "code": "ES",
    "group": "Central America",
    "notes": ""
  },
  {
    "name": "Nicaragua",
    "code": "NI",
    "group": "Central America",
    "notes": ""
  },
  {
    "name": "San Andrés and Providencia",
    "code": "SP",
    "group": "Central America",
    "notes": "[part of Colombia, off Nicaragua]",
    "inatAliases": [
      "San Andres y Providencia",
      "San Andres",
      "Archipielago de San Andres, Providencia y Santa Catalina",
      "San Andres, Providencia and Santa Catalina"
    ]
  },
  {
    "name": "Guatemala",
    "code": "GT",
    "group": "Central America",
    "notes": ""
  },
  {
    "name": "Belize",
    "code": "BZ",
    "group": "Central America",
    "notes": ""
  },
  {
    "name": "Costa Rica",
    "code": "CR",
    "group": "Central America",
    "notes": "[mainland]"
  },
  {
    "name": "Panama",
    "code": "PA",
    "group": "Central America",
    "notes": ""
  },
  {
    "name": "Cocos Island",
    "code": "CS",
    "group": "Pacific Islands",
    "notes": "[Costa Rica]",
    "inatAliases": [
      "Isla del Coco",
      "Isla de Coco"
    ]
  },
  {
    "name": "Galapagos Islands",
    "code": "GA",
    "group": "Pacific Islands",
    "notes": "[Ecuador]",
    "inatAliases": [
      "Galapagos",
      "Islas Galapagos",
      "Galapagos Province",
      "Provincia de Galapagos"
    ]
  },
  {
    "name": "French Guiana",
    "code": "FG",
    "group": "South America",
    "notes": "",
    "inatAliases": [
      "Guyane",
      "Guyane francaise"
    ]
  },
  {
    "name": "Suriname",
    "code": "SR",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Guyana",
    "code": "GY",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Aruba",
    "code": "AW",
    "group": "South America",
    "notes": "[off Venezuela]"
  },
  {
    "name": "Curaçao",
    "code": "CC",
    "group": "South America",
    "notes": "[off Venezuela]"
  },
  {
    "name": "Venezuela",
    "code": "VE",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Trinidad and Tobago",
    "code": "TT",
    "group": "South America",
    "notes": "",
    "inatAliases": [
      "Trinidad & Tobago"
    ]
  },
  {
    "name": "Colombia",
    "code": "CO",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Ecuador",
    "code": "EC",
    "group": "South America",
    "notes": "[Mainland]"
  },
  {
    "name": "Peru",
    "code": "PE",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Bolivia",
    "code": "BO",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Brazil",
    "code": "BR",
    "group": "South America",
    "notes": "",
    "inatAliases": [
      "Brasil"
    ]
  },
  {
    "name": "Paraguay",
    "code": "PY",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Uruguay",
    "code": "UY",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Argentina",
    "code": "AR",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Chile",
    "code": "CL",
    "group": "South America",
    "notes": ""
  },
  {
    "name": "Falkland Islands",
    "code": "FK",
    "group": "South America",
    "notes": "",
    "inatAliases": [
      "Islas Malvinas",
      "Falkland Islands (Malvinas)"
    ]
  },
  {
    "name": "Bermuda",
    "code": "BE",
    "group": "Bermuda",
    "notes": ""
  },
  {
    "name": "Bahamas",
    "code": "BA",
    "group": "Bahamas",
    "notes": "",
    "inatAliases": [
      "The Bahamas"
    ]
  },
  {
    "name": "Turks and Caicos Islands",
    "code": "TC",
    "group": "Bahamas",
    "notes": ""
  },
  {
    "name": "Cayman Islands",
    "code": "CA",
    "group": "Greater Antilles",
    "notes": ""
  },
  {
    "name": "Cuba",
    "code": "CU",
    "group": "Greater Antilles",
    "notes": ""
  },
  {
    "name": "Dominican Republic",
    "code": "DO",
    "group": "Greater Antilles",
    "notes": "",
    "inatAliases": [
      "Republica Dominicana"
    ]
  },
  {
    "name": "Haiti",
    "code": "HT",
    "group": "Greater Antilles",
    "notes": ""
  },
  {
    "name": "Jamaica",
    "code": "JA",
    "group": "Greater Antilles",
    "notes": ""
  },
  {
    "name": "Navassa Island",
    "code": "NA",
    "group": "Greater Antilles",
    "notes": "",
    "inatAliases": [
      "Isla Navaza"
    ]
  },
  {
    "name": "Puerto Rico",
    "code": "PR",
    "group": "Greater Antilles",
    "notes": "",
    "inatAliases": [
      "Commonwealth of Puerto Rico"
    ]
  },
  {
    "name": "Anguilla",
    "code": "AN",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "Anguilla (UK)"
    ]
  },
  {
    "name": "Antigua and Barbuda",
    "code": "AB",
    "group": "Leeward Islands",
    "notes": ""
  },
  {
    "name": "Bonaire",
    "code": "BN",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "Bonaire, Caribbean Netherlands"
    ]
  },
  {
    "name": "British Virgin Islands",
    "code": "BV",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "Virgin Islands, British"
    ]
  },
  {
    "name": "Guadeloupe",
    "code": "GU",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "Guadeloupe (France)"
    ]
  },
  {
    "name": "Montserrat",
    "code": "MO",
    "group": "Leeward Islands",
    "notes": ""
  },
  {
    "name": "Saba",
    "code": "SA",
    "group": "Leeward Islands",
    "notes": ""
  },
  {
    "name": "Saint Barthélemy",
    "code": "SB",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "St. Barthelemy",
      "Saint Barthelemy (France)"
    ]
  },
  {
    "name": "Saint Kitts and Nevis",
    "code": "SK",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "St. Kitts and Nevis",
      "Saint Christopher and Nevis"
    ]
  },
  {
    "name": "Saint Martin",
    "code": "SM",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "Saint-Martin (French part)",
      "Saint Martin (French part)",
      "Saint-Martin (France)",
      "Collectivity of Saint Martin"
    ]
  },
  {
    "name": "Sint Eustatius",
    "code": "SE",
    "group": "Leeward Islands",
    "notes": ""
  },
  {
    "name": "Sint Maarten",
    "code": "SI",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "Sint Maarten (Dutch part)"
    ]
  },
  {
    "name": "United States Virgin Islands",
    "code": "UV",
    "group": "Leeward Islands",
    "notes": "",
    "inatAliases": [
      "U.S. Virgin Islands",
      "US Virgin Islands",
      "Virgin Islands, U.S."
    ]
  },
  {
    "name": "Barbados",
    "code": "BS",
    "group": "Windward Islands",
    "notes": ""
  },
  {
    "name": "Grenada",
    "code": "GR",
    "group": "Windward Islands",
    "notes": ""
  },
  {
    "name": "Dominica",
    "code": "DA",
    "group": "Windward Islands",
    "notes": ""
  },
  {
    "name": "Martinique",
    "code": "MA",
    "group": "Windward Islands",
    "notes": ""
  },
  {
    "name": "Saint Lucia",
    "code": "SL",
    "group": "Windward Islands",
    "notes": "",
    "inatAliases": [
      "St. Lucia"
    ]
  },
  {
    "name": "Saint Vincent and the Grenadines",
    "code": "SV",
    "group": "Windward Islands",
    "notes": "",
    "inatAliases": [
      "St. Vincent and the Grenadines"
    ]
  }
]);
