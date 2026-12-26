export const categories=["Metal ceilings","Exterior louvers and façades","Sun control","Exterior cladding","Custom systems","Suspension and accessories","Other ceilings"] as const;
export type ProfileKey="c84"|"r84"|"r184"|"u50"|"f150"|"s300"|"cell"|"box50"|"h3"|"tile"|"plain";
export type Product={slug:string;name:string;cat:number;variants:string;material:string;size:string;thickness:string;length:string;finish:string;uses:string;img?:string;mount:string;perf?:string;profile?:ProfileKey};
const GA="Galvanized steel or aluminium",TBC="To be confirmed",C="Powder coated or coil coated",CAR="Profiles clipped to carriers hung on suspension rods",EXT="Brackets and carriers fixed to a structure designed for wind load";
const p=(slug:string,name:string,cat:number,variants:string,material:string,size:string,thickness:string,length:string,finish:string,uses:string,mount:string,img?:string,perf="On request, subject to profile"):Product=>({slug,name,cat,variants,material,size,thickness,length,finish,uses,mount,img,perf});
export const products:Product[]=[
p("u-baffle-ceiling","U-shaped baffle ceiling",0,"U25, U50, U75, custom sections, variable spacing, wood finish",GA,"Widths 25–75 (also 50/125/150 listed); depth 50–100","GI 0.40–0.50; Al 0.50–0.70","Up to 4 m",C+"; wood look subject to sample","Offices, hotels, restaurants, auditoriums",CAR,"baffle"),
p("r-series-linear-ceiling","R / RF-series linear ceiling",0,"60R, 84R, 184R, RF flush cap, open and closed joint",GA,"Widths 60, 84, 184; depth 13","GI 0.40–0.50; Al 0.50–0.70","3–4 m; 5 m selected",C,"Retail, commercial interiors, transport",CAR,"r"),
p("c-series-linear-ceiling","C-series closed linear ceiling",0,"34C, 60C, 84C, 140C, 184C; 135C and 210C on consultation",GA+" (selected profiles)","Modules 50–200; depth 12.5 (84C: 13)","GI 0.40–0.50; Al 0.50–0.70","3–4 m; 84C to 5 m",C,"Offices, corridors, retail, canopies",CAR,"c"),
p("f-series-interlocking-ceiling","F-series interlocking ceiling",0,"150F; 200F on consultation",GA,"150 × 17; carrier module 150","GI 0.50; Al 0.65","Up to 5 m","55 µm powder or 25 µm polyester coil coating","Canopies, industrial interiors, wall lining",CAR),
p("s-series-linear-planks","S-series linear planks",0,"150S, 240S, 300S, custom widths",GA,"Widths 150, 240, 300; height 24","GI 0.40–0.50; Al 0.50–0.70","Up to 2.4 m","Coated","Lobbies, corridors, workspaces",CAR,"s"),
p("open-cell-ceiling","Open cell ceiling",0,"75, 100, 150, 200 square; rectangular on request",GA,"Member 15 × 40; modules 600 × 600 or 600 × 1200","GI 0.40–0.50; Al 0.50–0.60","Module based","Powder coated","Airports, retail, exhibition spaces","Grid modules hung from suspension rods","open","Not applicable"),
p("lay-in-metal-tiles","Lay-in metal tiles",0,"Square edge, bevel edge, plain, perforated",GA,"575 × 575, 585 × 585, 575 × 1175, 585 × 1185","Al 0.50–0.60; GI to be confirmed","Tile sizes",C,"Offices, healthcare, education","Tiles rest in an exposed T-grid","layin","Plain or perforated"),
p("clip-in-metal-tiles","Clip-in metal tiles",0,"600 × 600, 600 × 1200, 300 × 1200",GA,"600 × 600, 600 × 1200, 300 × 1200","GI 0.40–0.50; Al 0.50–0.70","Tile sizes",C,"Workplaces, hotels, public interiors","Tiles clip into a concealed suspension grid","clipin","Plain or perforated"),
p("u-exterior-louvers","U-shaped exterior louvers",1,"U25, U50, U75, box sections; horizontal or vertical",GA,"Width 25–75; height up to 50","GI 0.40–0.50; Al 0.50–0.70","Up to 4 m","Exterior powder coating","Façades, screening, service areas",EXT,"ulouver"),
p("r-series-exterior","R-series exterior louvers and cladding",1,"38R, 60R, 84R, 184R",GA,"84R depth 13–15; other profiles vary","GI 0.40–0.50; Al 0.50–0.71","Up to 4 m; 84R to 5 m","Exterior grade coating","Towers, elevations, duct cladding",EXT,"round"),
p("architectural-facade-louvers","Architectural façade louvers",1,"Decorative, ventilation, equipment screening, custom",TBC,TBC,TBC,TBC,"Project specific","Plant screens, elevations",EXT),
p("sun-louvers","Architectural sun louvers",2,"Horizontal, vertical, angled, blade, brise-soleil; H-3, SL-4, SL-5, 84R",GA,"Reference panel 84 × 16; geometry varies","GI 0.50; Al 0.65","Up to 5 m","Exterior grade coating","Glazed façades, windows, screens",EXT,"sun"),
p("cell-cladding","Cell louvers and cladding",3,"Square and rectangular modules","Galvanized steel; others to be confirmed","Member 25 wide, 30 deep","GI 0.50","Project specific","Project specific exterior finish","Elevations, privacy screens",EXT,"cell"),
p("linear-metal-cladding","Linear and interlocking cladding",3,"Linear, interlocking, U-shaped, duct, elevation panels",TBC,TBC,TBC,TBC,"Exterior grade coating","Commercial and industrial elevations",EXT),
p("custom-architectural-systems","Customized architectural systems",4,"Perforated panels, screens, wood finish panels, feature walls, bespoke profiles","Stainless steel and others subject to confirmation",TBC,TBC,TBC,"To sample","Feature interiors and façades","Designed per project",undefined,"Pattern to be agreed"),
p("suspension-accessories","Suspension and accessories",5,"Carriers, rods, T-grid, edge profiles, spring clips, brackets, couplers",TBC,"Matched to the panel system",TBC,TBC,TBC,"All ceiling systems","Coordinated with the chosen system"),
p("pvc-gypsum-tiles","PVC laminated gypsum tiles",6,"Embossed PVC face, foil back; subject to availability","Gypsum board, PVC, aluminium foil",TBC,TBC,TBC,"Embossed PVC","Offices, corridors","Laid in a T-grid","pvc","Not applicable"),
];
export const spec=(p:Product):[string,string][]=>[["Variants",p.variants],["Material",p.material],["Dimensions (mm)",p.size],["Thickness (mm)",p.thickness],["Length",p.length],["Surface finish",p.finish],["Perforation",p.perf!],["Mounting",p.mount],["Applications",p.uses]];
export const disclaimer="Dimensions, materials and coatings are indicative and subject to technical confirmation before quotation or manufacture.";

/* Imagery (AI-generated, illustrative) and section drawing for each product */
const media:Record<string,[string,ProfileKey]>={
"u-baffle-ceiling":["baffle","u50"],"r-series-linear-ceiling":["concourse","r84"],"c-series-linear-ceiling":["metro","c84"],
"f-series-interlocking-ceiling":["canopy","f150"],"s-series-linear-planks":["planks","s300"],"open-cell-ceiling":["opencell","cell"],
"lay-in-metal-tiles":["layin","tile"],"clip-in-metal-tiles":["clipin","tile"],"u-exterior-louvers":["ulouver","box50"],
"r-series-exterior":["rcladding","r184"],"architectural-facade-louvers":["plantscreen","h3"],"sun-louvers":["sun","h3"],
"cell-cladding":["cell","cell"],"linear-metal-cladding":["linearcladding","f150"],"custom-architectural-systems":["perforated","plain"],
"suspension-accessories":["suspension","plain"],"pvc-gypsum-tiles":["pvc","tile"]};
products.forEach(x=>{const m=media[x.slug];if(m){x.img=m[0];x.profile=m[1]}});
export const img=(name?:string)=>name?`/media/${name}.webp`:undefined;
export const families:{name:string;cats:number[]}[]=[{name:"Ceilings",cats:[0,6]},{name:"Façades and cladding",cats:[1,3]},{name:"Sun control",cats:[2]},{name:"Custom and accessories",cats:[4,5]}];
