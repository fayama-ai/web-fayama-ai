"use client";

import { useLanguage } from "@/lib/i18n";

// Photos de Wikimedia Commons : leurs licences imposent de citer l'auteur. Elles sont recadrées sur le site.
const CREDITS: [file: string, author: string, licence: string][] = [
  ["Ghanaian_Cocoa_Farmer_on_Phone.jpg", "IanCamp", "CC BY-SA 4.0"],
  ["Senegal_River_SPOT_1132.jpg", "CNES, Spot Image", "CC BY-SA 3.0"],
  ["Sorghum_as_high_as_the_elephant's_eye.jpg", "NoahElhardt", "CC BY-SA 4.0"],
  ["Mahangu_field_in_the_Northern_part_of_Namibia.jpg", "Shikoha Tautiko", "CC BY-SA 4.0"],
  ["Nokia_1280_side_view.jpg", "HelenOnline", "CC BY-SA 3.0"],
  ["EWE_WIKIMEDIANS_05.jpg", "Amuzujoe", "CC BY-SA 4.0"],
  ["Mahangu_(pearl_millet)_field_flourishing_in_the_perfect_climate_in_the_rural_north_of_Namibia.jpg", "Shikoha Tautiko", "CC BY-SA 4.0"],
  ["UGANDA_ADAPT_2010_(5020712262).jpg", "US Army Africa", "CC BY 2.0"],
  ["ASC_Leiden_-_van_de_Bruinhorst_Collection_-_Somaliland_2019_-_4720_-_\"Dhaweeye\"._An_Uber-like_system_for_taxi_transportation_over_0.41_km_on_the_screen_of_a_Nokia_6601_mobile_phone..jpg", "Gerard van de Bruinhorst", "CC BY-SA 4.0"],
  ["Tri_des_huîtres_par_les_cueilleuses_traditionnelles_d'huîtres_de_mangrove,_région_du_Sine_Saloum,_femmes_du_village_de_Soucouta,_Sé.jpg", "Julien saison", "CC BY-SA 4.0"],
  ["DSC7192_(5154975822).jpg", "CIAT", "CC BY-SA 2.0"],
  ["Women_smallholder_farmers_in_Kenya.jpg", "McKay Savage", "CC BY 2.0"],
];

export function PhotoCredits() {
  const { lang } = useLanguage();
  const title = lang === "fr" || lang === "wo" ? "Crédits photos (Wikimedia Commons, images recadrées)" : "Photo credits (Wikimedia Commons, cropped)";

  return (
    <section className="bg-background pb-24">
      <div className="section-shell">
        <h2 className="font-heading text-lg font-bold text-earth">{title}</h2>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          {CREDITS.map(([file, author, licence]) => (
            <li key={file} className="break-words">
              <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {file.replace(/_/g, " ").replace(/\.jpg$/, "")}
              </a>
              , {author}, {licence}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
