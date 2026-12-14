import antartidaport from "@/assets/antartidaport.jpg";
import articport from "@/assets/articport.jpg";
import beagle1 from "@/assets/beagle_1.jpg";
import bb1 from "@/assets/BB1.jpg";
import marargentino from "@/assets/marargentino.png";
import ant26port from "@/assets/Ant26port.jpeg";
import ant26_1 from "@/assets/antartida26 (1).jpeg";
import ant26_2 from "@/assets/antartida26 (2).jpeg";
import ant26_3 from "@/assets/antartida26 (3).jpeg";
import ant26_4 from "@/assets/antartida26 (4).jpeg";
import ant26_5 from "@/assets/antartida26 (5).jpeg";
import ant26_6 from "@/assets/antartida26 (6).jpeg";
import ant26_7 from "@/assets/antartida26 (7).jpeg";
import ant26_8 from "@/assets/antartida26 (8).jpeg";
import ant26_9 from "@/assets/antartida26 (9).jpeg";
import ant26_10 from "@/assets/antartida26 (10).jpeg";
import ant26_11 from "@/assets/antartida26 (11).jpeg";
import ant26_12 from "@/assets/antartida26 (12).jpeg";
import ant26_13 from "@/assets/antartida26 (13).jpeg";
import ant26_14 from "@/assets/antartida26 (14).jpeg";
import ant26_15 from "@/assets/antartida26 (15).jpeg";
import ant26_16 from "@/assets/antartida26 (16).jpeg";
import ant26_17 from "@/assets/antartida26 (17).jpeg";
import ant26_18 from "@/assets/antartida26 (18).jpeg";
import Ant24_3 from "@/assets/Ant24_3.jpg";
import Ant24_1 from "@/assets/Ant24_1.jpg";
import Ant24_2 from "@/assets/Ant24_2.jpg";
import Ant24_4 from "@/assets/Ant24_4.jpg";
import Ant24_5 from "@/assets/Ant24_5.jpg";
import Ant24_6 from "@/assets/Ant24_6.jpg";
import Ant24_7 from "@/assets/Ant24_7.jpg";
import Ant24_8 from "@/assets/Ant24_8.jpg";
import Beagle23_port from "@/assets/Beagle23 (1).jpg";
import Beagle23_2 from "/src/assets/Beagle23 (2).jpg";
import Beagle23_3 from "/src/assets/Beagle23 (3).jpg";
import Beagle23_4 from "/src/assets/Beagle23 (4).jpg";
import Beagle23_5 from "/src/assets/Beagle23 (5).jpg";
import Beagle23_6 from "/src/assets/Beagle23 (6).jpg";
import Beagle23_7 from "/src/assets/Beagle23 (7).jpg";
import Beagle23_8 from "/src/assets/Beagle23 (8).jpg";
import Beagle23_9 from "/src/assets/Beagle23 (9).jpg";
import Beagle23_10 from "/src/assets/Beagle23 (10).jpg";
import Beagle24_1 from "/src/assets/Beagle24_1.jpg";
import Beagle24_2 from "/src/assets/Beagle24_2.jpg";
import Core_baja from "/src/assets/core_bajando.mp4";
import artico1 from "@/assets/Artico26/artico1.jpeg";
import artico2 from "@/assets/Artico26/artico2.jpg";
import artico3 from "@/assets/Artico26/artico3.jpeg";
import artico4 from "@/assets/Artico26/artico4.jpg";
import artico5 from "@/assets/Artico26/artico5.jpeg";
import artico6 from "@/assets/Artico26/artico6.jpg";
import artico7 from "@/assets/Artico26/artico7.jpg";
import artico8 from "@/assets/Artico26/artico8.jpg";
import artico9 from "@/assets/Artico26/artico9.jpg";
import artico10 from "@/assets/Artico26/artico10.jpg";
import artico11 from "@/assets/Artico26/artico11.jpg";
import artico12 from "@/assets/Artico26/artico12.jpg";
import artico13 from "@/assets/Artico26/artico13.jpg";
import artico14 from "@/assets/Artico26/artico14.jpg";
import artico15 from "@/assets/Artico26/artico15.jpeg";

export interface Campaign {
  title: string;
  titleEn?: string;
  year: string;
  desc: string;
  descEn?: string;
  img: string;
  photos?: string[];
  video?:string[];
  id: string;
}

export interface ExpeditionZone {
  id: string;
  name: string;
  nameEn: string;
  img: string;
  campaigns: Campaign[];
}

export const expeditionZones: ExpeditionZone[] = [
  {
    id: "antartida",
    name: "Antártida",
    nameEn: "Antarctica",
    img: antartidaport,
    campaigns: [
      {
        id:"Antartida25/26",
        title: "Campaña Antártica 2025/2026 - Base Carlini, Isla 25 de Mayo",
        titleEn: "Antarctic Expedition 2025/2026 - Carlini Station, King George Island",
        year: "2025-2026",
        desc: "Estudio de biodiversidad mediante fototransectas (10-30m) en Caleta Potter. Incluyó análisis de agua y calibración de sensores oceanográficos para monitoreo ambiental. Participaron: Sofía Becerra, Sofía Risso y Alejo Bonifacio.",
        descEn: "Biodiversity study via photographic transects (10-30m) in Potter Cove. Includes water analysis and oceanographic sensor calibration for environmental monitoring. Participants: Sofía Becerra, Sofía Risso, and Alejo Bonifacio.",
        img: ant26port,
        photos: [ant26_1, ant26_2, ant26_3, ant26_4, ant26_5, ant26_6, ant26_7, ant26_8, ant26_9, ant26_10, ant26_11, ant26_12, ant26_13, ant26_14, ant26_15, ant26_16, ant26_17, ant26_18],
      },
      {
        id:"Antartida23/24",
        title: "Campaña Antártica 2023/2024- Base Carlini, Isla 25 de Mayo",
        titleEn: "Antarctic Expedition 2025/2026 - Carlini Station, King George Island",
        year: "2023-2024",
        desc: "Toma de muestras de sedimento dentro y fuera de parches de ensambles bentónicos de caleta Potter. Participaron Sofía Risso, Lucía Bergagna, María Piotto y Luciana Ferrero",
        descEn: "Sediment sampling inside and outside benthic assemblage patches at Potter Cove. Participants: Sofía Risso, Lucía Bergagna, María Piotto, and Luciana Ferrero.",
        img: Ant24_1,
        photos: [Ant24_2, Ant24_3, Ant24_4, Ant24_5, Ant24_6, Ant24_7, Ant24_8],
      },
    ],
  },
  {
    id: "artico",
    name: "Ártico",
    nameEn: "Arctic",
    img: articport,
    campaigns: [
      {
      id:"nochepolar",
      title: "Medusas en la oscuridad: ECOMARES en el Ártico durante la Noche Polar",
      titleEn: "Jellyfish in the Dark: ECOMARES in the Arctic during the Polar Night",
      year: "2026",
      desc: "Investigadoras de ECOMARES participan en un proyecto internacional que estudia las comunidades de zooplancton gelatinoso (medusas) en el Ártico. El trabajo se realiza en Ny-Ålesund (Svalbard), uno de los asentamientos científicos permanentes más septentrionales del mundo. Allí opera la base franco-alemana AWIPEV, una infraestructura internacional que brinda apoyo logístico y científico a proyectos de largo plazo sobre el funcionamiento y los cambios de los ecosistemas árticos.\n\nEl proyecto está liderado por la Dra. Charlotte Havermans (Universidad de Bremen, Alemania) y cuenta con la participación de la Dra. Micaela Ruiz y la Dra. Natalia Servetto, integrantes del grupo ECOMARES. Busca identificar qué especies de medusas permanecen activas durante los meses de oscuridad total y cuáles persisten hasta el comienzo de la primavera ártica.\n\nPara cubrir ese ciclo, el trabajo de campo se dividió en dos campañas. Natalia participó en la campaña de invierno, en plena Noche Polar, y Micaela en la de primavera. En ambas se combinan censos ópticos, muestreos con redes y análisis de ADN ambiental (eDNA) en muestras de agua y sedimentos. Con estos datos se estudia la dinámica poblacional de las medusas, sus interacciones tróficas y su papel en el acoplamiento entre la columna de agua y el fondo marino.\n\nLos resultados de ambas campañas se integrarán en una publicación conjunta. Además, aportarán una línea de base clave para evaluar los cambios futuros del ecosistema ártico en un contexto de calentamiento global y creciente “atlantificación”, es decir, la llegada cada vez mayor de aguas y especies de origen atlántico al Ártico.",
      descEn: "ECOMARES researchers are taking part in an international project studying gelatinous zooplankton (jellyfish) communities in the Arctic. The work takes place in Ny-Ålesund (Svalbard), one of the northernmost permanent scientific settlements in the world. It is home to the French-German AWIPEV station, an international facility that provides logistical and scientific support to long-term projects on the functioning and changes of Arctic ecosystems.\n\nThe project is led by Dr. Charlotte Havermans (University of Bremen, Germany) and includes the participation of Dr. Micaela Ruiz and Dr. Natalia Servetto, members of the ECOMARES group. It aims to identify which jellyfish species remain active during the months of total darkness and which persist until the beginning of the Arctic spring.\n\nTo cover this cycle, fieldwork was divided into two campaigns. Natalia took part in the winter campaign, in the middle of the Polar Night, and Micaela in the spring campaign. Both combine optical surveys, net sampling, and environmental DNA (eDNA) analysis of water and sediment samples. These data are used to study jellyfish population dynamics, their trophic interactions, and their role in the coupling between the water column and the seafloor.\n\nThe results of both campaigns will be integrated into a joint publication. They will also provide a key baseline for assessing future changes in the Arctic ecosystem in a context of global warming and growing \"Atlantification\", that is, the increasing arrival of Atlantic-origin waters and species into the Arctic.",
      img: artico15,
      photos: [artico1, artico2, artico3, artico4, artico5, artico6, artico7, artico8, artico9, artico10, artico11, artico12, artico13, artico14, artico15],
    },
    ],
  },
  {
    id: "beagle",
    name: "Canal Beagle",
    nameEn: "Beagle Channel",
    img: beagle1,
    campaigns: [
      {
        id:"Canalbeagle23",
        title: "Muestreo Canal Beagle 2023",
        titleEn: "Beagle Channel Sampling 2023",
        year: "2023",
        desc: "Campaña de muestreo de imágenes/videos a bordo del Buque de Investigación Científica Shenu (CADIC) utilizando el ROV en 7 sitios dentro del canal y colecta de ejemplares para análisis de carbono. Identificación y  procesamiento (toma de medidas dependiente para cada especie, peso húmedo, volumen desplazado, peso húmedo, materia orgánica e inorgánica) de ejemplares de diferentes tallas de especies presentes en las imágenes tomadas por el ROV. Participaron Martin Castro, Gustavo Lovrich, Lucia Bergagna, Juan Miller, Julieta Kaminsky, María Bagur, Ricardo Sahade, Sofia Risso",
        descEn: "Sampling campaign of images/videos aboard the Scientific Research Vessel Shenu (CADIC) using the ROV at 7 sites within the channel, and collection of specimens for carbon analysis. Identification and processing (species-specific measurements, wet weight, displaced volume, organic and inorganic matter) of specimens of different sizes from ROV images. Participants: Martín Castro, Gustavo Lovrich, Lucía Bergagna, Juan Miller, Julieta Kaminsky, María Bagur, Ricardo Sahade, Sofía Risso.",
        img: Beagle23_port,
        photos: [Beagle23_10, Beagle23_2, Beagle23_3, Beagle23_4, Beagle23_5, Beagle23_5, Beagle23_6, Beagle23_7, Beagle23_8, Beagle23_9],
      },
      {
        id:"Canalbeagle24",
        title: "Muestreo Canal Beagle Febrero y Octubre 2024",
        titleEn: "Beagle Channel Sampling 2024 October and February",
        year: "2024",
        desc: "Participación en las salidas mensuales ROMA a bordo del Shenu para colectar muestras de sedimentos en diferentes puntos a lo largo del canal para determinación de ácidos grasos y contenido de carbono, utilizando un corer de gravedad. Procesamiento de individuos para carbono. Integrantes: Lucía Bergagna, Sofia Risso.\n\n08/2024: Campaña de muestreo de imágenes/videos a bordo del Shenu (CADIC) utilizando el ROV en 10 sitios dentro del canal y colecta de ejemplares para análisis de carbono. Integrantes: Ricardo Sahade, María Bagur, Martín Castro, Juan Miller, Julieta Kaminsky, Gustavo Lovrich, Mariano Rodriguez",
        descEn: "Participation in monthly ROMA outings aboard the Shenu to collect sediment samples at different points along the channel for fatty acid and carbon content analysis using a gravity corer. Specimen processing for carbon analysis. Members: Lucía Bergagna, Sofia Risso.\n\n08/2024: Image/video sampling campaign aboard the Shenu (CADIC) using the ROV at 10 sites within the channel and specimen collection for carbon analysis. Members: Ricardo Sahade, María Bagur, Martín Castro, Juan Miller, Julieta Kaminsky, Gustavo Lovrich, Mariano Rodriguez.",
        img: Beagle24_1,
        photos: [Beagle24_2],
        video: [Core_baja],
      },
    ],
  },
  {
    id: "amp",
    name: "Areas Marinas Protegidas",
    nameEn: "Marine Protected Areas",
    img: bb1,
    campaigns: [],
  },
  {
    id: "mar-argentino",
    name: "Mar Argentino",
    nameEn: "Argentine Sea",
    img: marargentino,
    campaigns: [],
  },
];