const traits = [
  {
    "id": "region",
    "category": "location",
    "title": "Region",
    "weight": 10,
    "link": "",
    "options": []
  },
  {
    "id": "head_length",
    "category": "head",
    "title": "Is the length of the head at the height of the antennal bases more than half the height of the head? (see figure 66 in Whitworth 2006)",
    "weight": 2,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=17",
    "options": [
      {
        "label": "Head shorter; 'length of head at level of lunule less than half head height' (Whitworth 2006)",
        "description": "Head shorter; 'length of head at level of lunule less than half head height' (Whitworth 2006)."
      },
      {
        "label": "Head longer; 'length of head at level of lunule more than half head height' (Whitworth 2006)",
        "description": "Head longer; 'length of head at level of lunule more than half head height' (Whitworth 2006)."
      }
    ]
  },
  {
    "id": "frons_narrowing",
    "category": "frons",
    "title": "Does the frons narrow between the vertex and the antennal bases?",
    "weight": 7,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=5",
    "options": [
      {
        "label": "more or less parallel-sided, frons width significantly more than 20% of the head width at narrowest point",
        "description": "The frons is more or less parallel-sided, frons width significantly more than 20% of the head width at narrowest point."
      },
      {
        "label": "conspicuously narrowed above antennal bases, and the frons width is no more than about 15% of the head width at narrowest point (except in male L cuprina)",
        "description": "The frons is conspicuously narrowed above antennal bases, and the frons width is no more than about 15% of the head width at narrowest point (except in male L cuprina)."
      }
    ]
  },
  {
    "id": "frons_width_at_narrowest_to_help_id_males",
    "category": "frons",
    "title": "Frons width at narrowest (to help ID males).",
    "weight": 5,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=9",
    "options": [
      {
        "label": "at least 7% of the head width",
        "description": "The frons at narrowest is at least 7% of the head width."
      },
      {
        "label": "less than 7% of head width",
        "description": "The frons at narrowest is less than 7% of head width."
      }
    ]
  },
  {
    "id": "frons_width_at_narrowest_to_help_id_females",
    "category": "frons",
    "title": "Frons width at narrowest (to help ID females).",
    "weight": 6,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=11",
    "options": [
      {
        "label": "less than 35% head width",
        "description": "The frons at narrowest is less than 35% head width."
      },
      {
        "label": "at least 35% of head width",
        "description": "The frons at narrowest is at least 35% of head width."
      }
    ]
  },
  {
    "id": "fronto_orbital_plates_for_males_with_narrow_frons",
    "category": "frons",
    "title": "How widely separated are fronto-orbital plates? (for males).",
    "weight": 6,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=167",
    "options": [
      {
        "label": "strongly separated. See figures in Jones et al. 2019, p.174, 180",
        "description": "The fronto-orbital plates are strongly separated. See figures in Jones et al. 2019, p.174, 180."
      },
      {
        "label": "almost touching. See figures in Jones et al. 2019, p.167, 174, 180",
        "description": "The fronto-orbital plates are almost touching. See figures in Jones et al. 2019, p.167, 174, 180."
      },
      {
        "label": "somewhat separated. See figures in Jones et al. 2019, p.167",
        "description": "The fronto-orbital plates are somewhat separated. See figures in Jones et al. 2019, p.167."
      }
    ]
  },
  {
    "id": "frons_width_at_narrowest_for_males",
    "category": "frons",
    "title": "Round/estimate frons width at narrowest (for males).",
    "weight": 1,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=9",
    "options": [
      {
        "label": "about 20% head width",
        "description": "The frons at narrowest is about 20% head width."
      },
      {
        "label": "about 1% head width",
        "description": "The frons at narrowest is about 1% head width."
      },
      {
        "label": "about 3% head width",
        "description": "The frons at narrowest is about 3% head width."
      },
      {
        "label": "at least 30% head width",
        "description": "The frons at narrowest is at least 30% head width."
      },
      {
        "label": "about 8% head width",
        "description": "The frons at narrowest is about 8% head width."
      },
      {
        "label": "about 13% head width",
        "description": "The frons at narrowest is about 13% head width."
      },
      {
        "label": "about 5% head width",
        "description": "The frons at narrowest is about 5% head width."
      }
    ]
  },
  {
    "id": "ocellar_triangle",
    "category": "frons",
    "title": "Ocellar triangle size (see p141 in Jones et al. 2019).",
    "weight": 3,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=141",
    "options": [
      {
        "label": "relatively small, with basal swelling extending less than halfway to lunule",
        "description": "The ocellar triangle is relatively small, with basal swelling extending less than halfway to lunule."
      },
      {
        "label": "large, with base extending more than halfway to lunule",
        "description": "The ocellar triangle is large, with base extending more than halfway to lunule."
      }
    ]
  },
  {
    "id": "parafacial_width_at_level_of_lunule",
    "category": "frons",
    "title": "Parafacial width at level of lunule.",
    "weight": 3,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=179",
    "options": [
      {
        "label": "broader than the width of the first flagellomere",
        "description": "The parafacial width at the level of the lunule is broader than the width of the first flagellomere."
      },
      {
        "label": "narrower than the width of the first flagellomere",
        "description": "The parafacial width at the level of the lunule is narrower than the width of the first flagellomere."
      }
    ]
  },
  {
    "id": "parafacial_color",
    "category": "frons",
    "title": "Parafacial color? (figure on p.167 of Jones et al 2019)",
    "weight": 1,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=167",
    "options": [
      {
        "label": "\"orange\" (Whitworth 2014)",
        "description": "Parafacials are \"orange\" (Whitworth 2014)."
      },
      {
        "label": "\"bright silvery\" (Whitworth 2014)",
        "description": "Parafacials are \"bright silvery\" (Whitworth 2014)."
      },
      {
        "label": "\"dark silvery\" (Whitworth 2014)",
        "description": "Parafacials are \"dark silvery\" (Whitworth 2014)."
      },
      {
        "label": "\"golden-orange\" (Whitworth 2014)",
        "description": "Parafacials are \"golden-orange\" (Whitworth 2014)."
      },
      {
        "label": "\"pale gray\" (Whitworth 2014)",
        "description": "Parafacials are \"pale gray\" (Whitworth 2014)."
      },
      {
        "label": "\"pale orange\" (Whitworth 2014)",
        "description": "Parafacials are \"pale orange\" (Whitworth 2014)."
      }
    ]
  },
  {
    "id": "genae",
    "category": "head",
    "title": "Color of setae on lower genae (be careful not to confuse genae with postgenae).",
    "weight": 1,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=173",
    "options": [
      {
        "label": "pale setae",
        "description": "Lower genae with pale setae."
      },
      {
        "label": "dark setae",
        "description": "Lower genae with dark setae."
      }
    ]
  },
  {
    "id": "anterior_gena_color",
    "category": "head",
    "title": "Is anterior gena orange?",
    "weight": 2,
    "link": "",
    "options": [
      {
        "label": "Yes",
        "description": "Is anterior gena orange? Yes."
      },
      {
        "label": "No",
        "description": "Is anterior gena orange? No."
      }
    ]
  },
  {
    "id": "genal_dilation",
    "category": "head",
    "title": "Genal dilation (figure on p.167 of Jones et al 2019).",
    "weight": 1,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=167",
    "options": [
      {
        "label": "orangeish-white with lighter brown setae",
        "description": "Genal dilation orangeish-white with lighter brown setae."
      },
      {
        "label": "greyish-white with dark setae",
        "description": "Genal dilation greyish-white with dark setae."
      }
    ]
  },
  {
    "id": "angle_formed_by_vertical_setae",
    "category": "frons",
    "title": "What angle do the three vertical setae form?",
    "weight": 1,
    "link": "https://zookeys.pensoft.net/article/3908/element/2/11//",
    "options": [
      {
        "label": "a right angle",
        "description": "The three vertical setae form a right angle."
      },
      {
        "label": "an obtuse angle",
        "description": "The three vertical setae form an obtuse angle."
      }
    ]
  },
  {
    "id": "occipital_setae",
    "category": "head",
    "title": "Setae below and behind postocular setae (see figures of mexicana and eximia in Jones et al. 2019).",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=166",
    "options": [
      {
        "label": "pale and weak",
        "description": "Setae below and behind postocular setae (Whitworth 2014) are pale and weak."
      },
      {
        "label": "stout and black",
        "description": "Setae below and behind postocular setae (Whitworth 2014) are stout and black."
      },
      {
        "label": "tan and weak",
        "description": "Setae below and behind postocular setae (Whitworth 2014) are tan and weak."
      }
    ]
  },
  {
    "id": "occipital_setae_behind_inner_vertical_seta",
    "category": "head",
    "title": "Occipital setae behind inner vertical seta (see figures, e.g. in Jones et al. 2019)",
    "weight": 2,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=184",
    "options": [
      {
        "label": "a single seta.",
        "description": "The number of occipital setae behind the inner vertical seta (see figures, e.g. in Jones et al. 2019) is a single seta."
      },
      {
        "label": "two to five setae",
        "description": "The number of occipital setae behind the inner vertical seta (see figures, e.g. in Jones et al. 2019) is two to five setae."
      }
    ]
  },
  {
    "id": "1st_flagellomere_length_relative_to_eye_length",
    "category": "head",
    "title": "How long is the first flagellomere relative to the height of the eye?",
    "weight": 2,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=147",
    "options": [
      {
        "label": "in length, less than half of the eye's height in lateral view",
        "description": "The first flagellomere is in length, less than half of the eye's height in lateral view."
      }
    ]
  },
  {
    "id": "palps_color",
    "category": "head",
    "title": "Palps color.",
    "weight": 3,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=144",
    "options": [
      {
        "label": "entirely yellow-orange",
        "description": "The palps are entirely yellow-orange."
      },
      {
        "label": "at least partially dark brown to black",
        "description": "The palps are at least partially dark brown to black."
      }
    ]
  },
  {
    "id": "scutum_with_microtomentum_present_on_presutural_area",
    "category": "bodycolor",
    "title": "Thorax with microtomentum present on presutural area?",
    "weight": 3,
    "link": "",
    "options": [
      {
        "label": "absent, polished (Whitworth, 2014)",
        "description": "Thorax with microtomentum present on presutural area: absent, polished (Whitworth, 2014)."
      },
      {
        "label": "yes, heavy (Whitworth, 2014)",
        "description": "Thorax with microtomentum present on presutural area: yes, heavy (Whitworth, 2014)."
      },
      {
        "label": "small patches only (Whitworth, 2014)",
        "description": "Thorax with microtomentum present on presutural area: small patches only (Whitworth, 2014)."
      }
    ]
  },
  {
    "id": "scutum_with_microtomentum_present_on_postsutural_area",
    "category": "bodycolor",
    "title": "Thorax with microtomentum present on postsutural area? (rarely obvious without microscopic photos)",
    "weight": 1,
    "link": "",
    "options": [
      {
        "label": "absent, polished (Whitworth, 2014)",
        "description": "Thorax with microtomentum present on postsutural area? absent, polished (Whitworth, 2014)."
      },
      {
        "label": "yes, heavy (Whitworth, 2014)",
        "description": "Thorax with microtomentum present on postsutural area? yes, heavy (Whitworth, 2014)."
      }
    ]
  },
  {
    "id": "body_color",
    "category": "bodycolor",
    "title": "Color of thorax and abdomen? (unreliable for specimens that are no longer alive)",
    "weight": 5,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=27",
    "options": [
      {
        "label": "yellowish green",
        "description": "Thorax and abdomen are yellowish green."
      },
      {
        "label": "emerald green",
        "description": "Thorax and abdomen are emerald green."
      },
      {
        "label": "bluish",
        "description": "Thorax and abdomen are bluish."
      },
      {
        "label": "reddish-orange brown",
        "description": "Thorax and abdomen are reddish-orange brown."
      },
      {
        "label": "orangish green",
        "description": "Thorax and abdomen are orangish green."
      },
      {
        "label": "coppery brown",
        "description": "Thorax and abdomen are coppery brown."
      },
      {
        "label": "dull blackish with dense microtomentum",
        "description": "Thorax and abdomen are dull blackish with dense microtomentum."
      },
      {
        "label": "uniquely violet-pink",
        "description": "Thorax and abdomen are uniquely violet-pink."
      },
      {
        "label": "dull-colored with dense microtomentum",
        "description": "Thorax and abdomen are dull-colored with dense microtomentum."
      },
      {
        "label": "purpleish",
        "description": "Thorax and abdomen are purpleish."
      }
    ]
  },
  {
    "id": "presutural_acrostichal_setae_posterior_pair",
    "category": "thorax",
    "title": "Are the posterior pair of presutural acrostichal setae much closer together to one another than they are to the posterior dorsocentral setae?",
    "weight": 1,
    "link": "https://www.researchgate.net/profile/Terry-Whitworth/publication/270220615_First_record_of_Lucilia_bufonivora_Moniez_1876_Diptera_Calliphoridae_from_North_America_and_key_to_North_American_species_of_the_L_bufonivora_species_group/links/570faf7408aec95f06158813/First-record-of-Lucilia-bufonivora-Moniez-1876-Diptera-Calliphoridae-from-North-America-and-key-to-North-American-species-of-the-L-bufonivora-species-group.pdf#page=9",
    "options": [
      {
        "label": "No",
        "description": "Are the posterior pair of presutural acrostichal setae much closer together to one another than they are to the posterior dorsocentral setae? No."
      },
      {
        "label": "Yes",
        "description": "Are the posterior pair of presutural acrostichal setae much closer together to one another than they are to the posterior dorsocentral setae? Yes."
      }
    ]
  },
  {
    "id": "setulae_on_posterior_postpronotum",
    "category": "thorax",
    "title": "Setae on posterior postpronotum (see figures, e.g. in Jones et al. 2019)",
    "weight": 1,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=185",
    "options": [
      {
        "label": "small and number 2-3",
        "description": "The setulae on the posterior half of the postpronotum are small and number 2-3."
      },
      {
        "label": "larger and number 6-8",
        "description": "The setulae on the posterior half of the postpronotum are larger and number 6-8."
      }
    ]
  },
  {
    "id": "setulae_on_posterior_notopleuron",
    "category": "thorax",
    "title": "Setulae on posterior notopleuron (see figures, e.g. in Jones et al. 2019)",
    "weight": 1,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=185",
    "options": [
      {
        "label": "small and number 2-3",
        "description": "The setulae on the posterior margin of the notopleuron are small and number 2-3."
      },
      {
        "label": "larger and number 6-8",
        "description": "The setulae on the posterior margin of the notopleuron are larger and number 6-8."
      }
    ]
  },
  {
    "id": "acrostichals_postsutural",
    "category": "thorax",
    "title": "# of post-sutural acrostichal pairs.",
    "weight": 7,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=19",
    "options": [
      {
        "label": "two",
        "description": "The number of pairs of post-sutural acrostichal setae is two."
      },
      {
        "label": "three",
        "description": "The number of pairs of post-sutural acrostichal setae is three."
      }
    ]
  },
  {
    "id": "intra_alar_setae_presutural",
    "category": "thorax",
    "title": "Is a pre-sutural intra-alar seta present?",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=146",
    "options": [
      {
        "label": "present",
        "description": "A pre-sutural intra-alar seta is present."
      }
    ]
  },
  {
    "id": "intra_alar_setae_postsutural",
    "category": "thorax",
    "title": "# of postsutural intra-alar setae",
    "weight": 1,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=146",
    "options": [
      {
        "label": "two",
        "description": "The number of pairs of post-sutural intra-alar setae is two."
      }
    ]
  },
  {
    "id": "subcostal_sclerite_setae",
    "category": "wings",
    "title": "Does the subcostal sclerite (ventral wing base) have setae?",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=140",
    "options": [
      {
        "label": "no setae",
        "description": "The subcostal sclerite has no setae."
      },
      {
        "label": "1-5 black setae",
        "description": "The subcostal sclerite has 1-5 black setae."
      }
    ]
  },
  {
    "id": "basicosta_color",
    "category": "wings",
    "title": "What color is the basicosta?",
    "weight": 8,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=21",
    "options": [
      {
        "label": "brown",
        "description": "The basicosta is brown."
      },
      {
        "label": "pale orange",
        "description": "The basicosta is pale orange."
      }
    ]
  },
  {
    "id": "upper_calypter_color",
    "category": "wings",
    "title": "What color is the upper calypter?",
    "weight": 0,
    "link": "",
    "options": [
      {
        "label": "pale",
        "description": "The upper calypter is pale."
      },
      {
        "label": "brown",
        "description": "The upper calypter is brown."
      }
    ]
  },
  {
    "id": "lower_calypter_color",
    "category": "wings",
    "title": "What color is the lower calypter?",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=152",
    "options": [
      {
        "label": "brown",
        "description": "The lower calypter is brown."
      },
      {
        "label": "pale",
        "description": "The lower calypter is pale."
      }
    ]
  },
  {
    "id": "t3_polished_lacking_microtomentum",
    "category": "abdomen",
    "title": "T3 polished, lacking microtomentum?",
    "weight": 4,
    "link": "",
    "options": [
      {
        "label": "not polished (Whitworth 2014)",
        "description": "T3 polished, lacking microtomentum? not polished (Whitworth 2014)."
      },
      {
        "label": "rear edge of T3 polished (Whitworth 2014)",
        "description": "T3 polished, lacking microtomentum? rear edge of T3 polished (Whitworth 2014)."
      }
    ]
  },
  {
    "id": "abdominal_pubescence",
    "category": "abdomen",
    "title": "Abdomen \"with apparent mesal division in which one half is microtomentose, the other half shining when viewed from a sharp angle laterally\"? (Whitworth 2010)",
    "weight": 3,
    "link": "",
    "options": [
      {
        "label": "No",
        "description": "Abdomen \"with apparent mesal division in which one half is microtomentose, the other half shining when viewed from a sharp angle laterally\"? (Whitworth 2010)? No."
      },
      {
        "label": "Yes",
        "description": "Abdomen \"with apparent mesal division in which one half is microtomentose, the other half shining when viewed from a sharp angle laterally\"? (Whitworth 2010)? Yes."
      }
    ]
  },
  {
    "id": "t3_setae",
    "category": "abdomen",
    "title": "Are there long, erect setae in the middle of the posterior margin of tergite 3 (the first abdominal segment beyond the scutellum)?",
    "weight": 2,
    "link": "https://edankow.github.io/identify/lucilia/lucilia_us_canada.pdf#page=32",
    "options": [
      {
        "label": "without \"especially strong or erect\" median marginal setae (Whitworth 2006)",
        "description": "The posterior margin of tergite 3 has without \"especially strong or erect\" median marginal setae (Whitworth 2006)."
      },
      {
        "label": "\"1-2 pairs of long, erect median marginal setae\" (Whitworth 2006)",
        "description": "The posterior margin of tergite 3 has \"1-2 pairs of long, erect median marginal setae\" (Whitworth 2006)."
      }
    ]
  },
  {
    "id": "t4_pubescence",
    "category": "abdomen",
    "title": "T4 pubescence (appears as white dusting from certain angles in high-magnification photos)",
    "weight": 0,
    "link": "",
    "options": [
      {
        "label": "mostly pubescent, with posterior third of T4 polished",
        "description": "T4 (based on Whitworth 2010, 2014) is  mostly pubescent, with posterior third of T4 polished."
      },
      {
        "label": "basal third pubescent, with posterior two-thirds of T4 polished",
        "description": "T4 (based on Whitworth 2010, 2014) is  basal third pubescent, with posterior two-thirds of T4 polished."
      },
      {
        "label": "entirely pubescent",
        "description": "T4 (based on Whitworth 2010, 2014) is  entirely pubescent."
      },
      {
        "label": "entirely polished",
        "description": "T4 (based on Whitworth 2010, 2014) is  entirely polished."
      }
    ]
  },
  {
    "id": "t5_pubescence",
    "category": "abdomen",
    "title": "T5 pubescent? (appears as white dusting from certain angles in high-magnification photos)",
    "weight": 2,
    "link": "",
    "options": [
      {
        "label": "entirely polished",
        "description": "T5 (based on Whitworth 2006, 2010, 2014) is entirely polished."
      },
      {
        "label": "entirely pubescent",
        "description": "T5 (based on Whitworth 2006, 2010, 2014) is entirely pubescent."
      },
      {
        "label": "anterior half pubescent, posterior half polished",
        "description": "T5 (based on Whitworth 2006, 2010, 2014) is anterior half pubescent, posterior half polished."
      }
    ]
  },
  {
    "id": "male_cercus_in_lateral_view",
    "category": "terminalia",
    "title": "Male cercus, in lateral view",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=153",
    "options": [
      {
        "label": "with apical hook",
        "description": "Male cercus, in lateral view, with apical hook."
      }
    ]
  },
  {
    "id": "female_ovipositor_in_ventral_view",
    "category": "terminalia",
    "title": "Female ovipositor, in ventral view",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=154",
    "options": [
      {
        "label": "with ST7 narrowing posteriorly, and ST8 elongate and parallel-sided",
        "description": "Female ovipositor, in ventral view, with ST7 narrowing posteriorly, and ST8 elongate and parallel-sided."
      }
    ]
  },
  {
    "id": "male_terminalia",
    "category": "terminalia",
    "title": "Male cerci",
    "weight": 0,
    "link": "https://cjai.biologicalsurvey.ca/wp-content/uploads/2021/01/jwm_39.pdf#page=168",
    "options": [
      {
        "label": "posteriorly parallel; see Jones et al. 2019",
        "description": "Male cerci posteriorly parallel; see Jones et al. 2019."
      },
      {
        "label": "posteriorly divergent; see Jones et al. 2019",
        "description": "Male cerci posteriorly divergent; see Jones et al. 2019."
      }
    ]
  },
  {
    "id": "coxopleural_streak",
    "category": "thorax",
    "title": "Coxopleural streak?",
    "weight": 1,
    "link": "",
    "options": [
      {
        "label": "Absent (Whitworth 2014)",
        "description": "Coxopleural streak? Absent (Whitworth 2014)."
      },
      {
        "label": "Present (Whitworth 2014)",
        "description": "Coxopleural streak? Present (Whitworth 2014)."
      }
    ]
  },
  {
    "id": "color_of_seta_on_proepisternal_depression",
    "category": "thorax",
    "title": "Color of seta on proepisternal depression?",
    "weight": 1,
    "link": "",
    "options": [
      {
        "label": "pale (Whitworth 2014)",
        "description": "Color of seta on proepisternal depression? pale (Whitworth 2014)."
      },
      {
        "label": "dark (Whitworth 2014)",
        "description": "Color of seta on proepisternal depression? dark (Whitworth 2014)."
      }
    ]
  }
];
