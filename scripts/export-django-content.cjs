// Run from the Next.js root with npm dependencies installed.
// Produces the Django CMS catalog using original frontend data and inline copy.
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const esbuild = require("esbuild");

const sources = ["lib/design-ideas-data.ts", "lib/gallery-data.ts", "lib/pricing-data.ts",
  "lib/rooms-data-custom.ts", "lib/services-data-custom.ts", "lib/services-data.ts",
  "lib/consultation.ts", "components/rooms-book-data.ts", "components/rooms/room-style-data.ts",
  "lib/location-rooms-data.ts", "lib/instagram.ts"];
const bundled = esbuild.buildSync({
  stdin: { contents: sources.map((file, i) => 'import * as m' + i + ' from "./' + file + '";').join("\n") +
    "\nexport default [" + sources.map((_, i) => "m" + i).join(",") + "]", loader: "ts", resolveDir: process.cwd() },
  bundle: true, platform: "node", format: "cjs", write: false, tsconfig: "tsconfig.json",
  define: { "process.env.NEXT_PUBLIC_WHATSAPP_NUMBER": '""' },
}).outputFiles[0].text;
const exportsModule = {};
new Function("module", "require", bundled)(exportsModule, require);
const [ideasData, , { pricingData }, { rooms }, { services }, , consultation, , roomData, , instagram] = exportsModule.exports.default;
const { designIdeasItems: ideas, designIdeasCategories } = ideasData;
const pages = [];
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function section(key, title, renderer, fields = {}, items = []) { return { key, title, renderer, ...fields, items }; }
function item(key, title, fields = {}) { return { key: String(key), title, ...fields }; }
function page(url, title, sections, description = "") {
  pages.push({ key: url === "/" ? "home" : slug(url), path: url, title, seo_title: title, seo_description: description.slice(0, 320), sections });
}
function syntax(file) {
  return ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
}
function nodes(file, pred) {
  const found = [];
  function visit(n) { if (pred(n)) found.push(n); ts.forEachChild(n, visit); }
  visit(syntax(file));
  return found;
}
// Extract literal data directly. Icon references are presentation only.
function literal(n) {
  if (!n) return undefined;
  if (ts.isStringLiteralLike(n)) return n.text;
  if (ts.isNumericLiteral(n)) return Number(n.text);
  if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(n)) return n.elements.map(literal);
  if (ts.isObjectLiteralExpression(n)) return Object.fromEntries(n.properties.filter(ts.isPropertyAssignment)
    .map(p => [p.name.getText().replace(/^['"]|['"]$/g, ""), literal(p.initializer)]));
  return undefined;
}
function variable(file, name) {
  const declaration = nodes(file, n => ts.isVariableDeclaration(n) && n.name.getText() === name)[0];
  if (!declaration) throw Error(file + ": missing " + name);
  return literal(declaration.initializer);
}
function copy(file, tags) {
  return nodes(file, n => ts.isJsxElement(n) && tags.includes(n.openingElement.tagName.getText()))
    .map(n => n.children.map(c => ts.isJsxText(c) ? c.getText() : "").join(" ").replace(/\s+/g, " ").trim()).filter(Boolean);
}
const textItems = (texts, prefix = "text") => texts.map((s, i) => item(prefix + "-" + (i + 1), "", {body:s}));
const photos = images => images.map((p, i) => item("photo-" + (i + 1), typeof p === "string" ? "" : p.alt || "", {
  media: typeof p === "string" ? p : p.image, alt_override: typeof p === "string" ? "" : p.alt || "" }));
const ideaItem = x => item(x.id, x.title, { label: x.category, body: x.description, media:x.src, alt_override:x.alt || x.title,
  link_url:"/design-ideas/" + x.id, extra_label:[x.room,x.style,x.location].filter(Boolean).join(" · ") });
const roomItem = x => item(x.id, x.title, { body:x.description, media:x.image, label:x.category, extra_label:(x.tags || []).join(" · "), link_url:"/rooms/" + x.id });
const styleItem = (x, href) => item(x.slug, x.title, {body:x.detail, media:x.image, link_url:href + x.slug});
const fromStrings = (list, prefix) => list.map((t, i) => item(prefix + "-" + (i + 1), t));

const heroFile = "components/sections/hero-section.tsx";
const sideImages = variable(heroFile, "sideImages");
const intro = variable("components/sections/hero-text-section.tsx", "phrases");
const roomSlides = variable("components/sections/technology-section.tsx", "rooms");
const surfaces = variable("components/sections/collection-section.tsx", "surfaces");
const timeline = variable("components/services/project-timeline.tsx", "stages").map((x,i)=>({key:["consultation","concept","final-design","implementation","completion"][i],title:x.title,duration:x.time}));
const timelineSection = hero => section("project-timeline", hero ? "3D hero and timeline" : "3D project timeline", "timeline",
  {heading:hero?"Our services":"Project timing", shared_source:"timeline",cta_label:"Explore services",cta_url:hero?"#offerings":"/services#offerings"});
page("/", "Home", [
  section("hero","Hero","hero",{media:"/images/hero-living-room.jpg", body:"मायाले सजिएको घर",cta_label:"Start your project",cta_url:"/contact"},sideImages.map((x,i)=>item("side-"+i,x.alt,{media:x.src,label:x.position,alt_override:x.alt}))),
  section("intro","Intro","intro_rotator",{eyebrow:"Sajawat Interiors · Pokhara"},intro.map((t,i)=>item("line-"+(i+1),t))),
  section("featured-projects","Featured projects","featured_projects",{cta_label:"All design ideas",cta_url:"/design-ideas"},ideas.filter(x=>x.category==="featured").map(ideaItem)),
  section("room-showcase","Room showcase","room_showcase",{},roomSlides.map(x=>item(x.id,x.title,{label:x.name,media:"/images/luxury-"+x.id+".png",link_url:"/rooms/"+x.id}))),
  timelineSection(false),
  section("surface-options","Surface options","surface_options",{body:"Select a finish to see its colour palette."},surfaces.map(x=>item(slug(x.name),x.name,{label:x.price,body:x.notes,media:"/images/"+x.image+".png",extra_label:x.colours.join(", ")}))),
  section("instagram","You dream. We create.","gallery",{eyebrow:"From the studio",cta_label:instagram.instagramHandle,cta_url:instagram.instagramUrl},
    instagram.studioPosts.map(x=>item(slug(x.title),x.title,{media:x.image,alt_override:x.alt,link_url:x.url}))),
]);

const serviceFile = "app/services/page.tsx";
const payments = variable(serviceFile,"payments").map(([amount,title,description])=>({key:slug(title),title,percent:amount.replace("%",""),description}));
page("/services","Services",[
  timelineSection(true),
  section("introduction","Interior design and installation","text",{eyebrow:"Sajawat Interiors · Pokhara",body:copy(serviceFile,["p"])[1],media:"/design-ideas/mongolian-modern.jpg"},fromStrings(["View sketch","View room"],"toggle")),
  section("what-we-do","What we do","cards",{},consultation.coreServices.map(x=>item(x.id,x.title,{label:x.category,body:x.description+"\n\n"+x.includes.join("\n"),media:x.image,link_url:x.path ?? x.booking}))),
  section("site-visits","Site visits","steps",{body:"Estimated fee of "+consultation.visitFee+" per visit.",media:"/images/studio/site-visit.webp",cta_label:"Request a visit",cta_url:"/contact?visit=1"},variable(serviceFile,"visitSteps").map(x=>item(slug(x.title),x.title,{body:x.description}))),
  section("payment-options","Payment options","payments",{shared_source:"payments"},payments.map(x=>item(x.key,x.title,{label:x.percent+"%",body:x.description}))),
  section("pricing-packages","Pricing & packages","packages",{shared_source:"packages",body:pricingData.pricingNote,cta_label:"Get started",cta_url:"/contact"}),
]);
for(const service of services) {
  const file = "app/services/"+service.id+"/page.tsx";
  const heading = copy(file,["h1"])[0] || service.title;
  const body = copy(file,["p"]).join("\n\n") || service.description;
  const urls = nodes(file,n=>ts.isStringLiteralLike(n) && /^(https:\/\/images\.unsplash\.com\/|\/images\/|\/design-ideas\/)/.test(n.text)).map(n=>n.text);
  page("/services/"+service.id,heading,[section("intro",heading,"text",{body}),section("gallery","Gallery","gallery",{},photos([...new Set(urls)])),section("features","Service features","cards",{body:service.description},fromStrings(service.features,"feature"))],body);
}

const aboutFile="app/about/page.tsx";
const aboutCopy=copy(aboutFile,["p"]);
const values=variable(aboutFile,"values");
const team=variable("app/about/team-gallery.tsx","team");
page("/about","About",[
  section("studio","Our studio in Pokhara","hero",{eyebrow:aboutCopy[0],body:aboutCopy[1],media:"/design-ideas/nepali-biophilic.jpg"}),
  section("our-story","Our story","text",{body:aboutCopy.slice(2,5).join("\n\n")},photos([{image:"/images/studio/worktable.webp",alt:"Floor plans, timber samples and woven fabric on a designer’s worktable"},{image:"/design-ideas/nepali-minimalist.jpg",alt:"A sunlit sitting room with timber beams and woven chairs"}])),
  section("mission-vision","Mission & vision","cards",{},["Our mission","Our vision","Our approach"].map((t,i)=>item(slug(t),t,{body:aboutCopy[i+5]}))),
  section("values","What Matters to Us","cards",{},values.map(x=>item(slug(x.title),x.title,{body:x.description,media:x.image,alt_override:x.alt}))),
  section("team","Meet the team","team",{cta_label:"Our services",cta_url:"/services"},team.map(x=>item(slug(x.name),x.name,{label:x.role,body:x.description,media:x.portrait}))),
]);

const roomCategories=nodes("app/rooms/rooms-client.tsx",n=>ts.isVariableDeclaration(n)&&n.name.getText()==="roomCategories").map(n=>literal(n.initializer))[0];
const roomStyle = id=>roomData.getRoomStyles(id);
const fallbackLocationImages=["/design-ideas/nepali-minimalist.jpg","/design-ideas/newari-fusion.jpg","/design-ideas/mongolian-modern.jpg","/design-ideas/nepali-biophilic.jpg"];
const fallbackLocations=[["Kathmandu City","kathmandu-city","Compact floor plans and built-in storage."],["Lalitpur Residence","lalitpur-residence","Carved timber and patterned textiles."],["Pokhara Lakeside","pokhara-lakeside","Low seating with a view outdoors."],["Chitwan Jungle","chitwan-jungle","Woven shades and shaded terraces."]].map(([title,slug,detail],i)=>({title,slug,detail,image:fallbackLocationImages[i]}));
page("/rooms","Rooms",[
  section("hero","Rooms","video_hero",{media:"/videos/rooms-hero.mp4",body:"Find a layout for your home, office or café. See how furniture, light and storage fit together in each room.",cta_label:"Browse designs",cta_url:"#room-collection"},[item("poster","Video poster",{media:"/design-ideas/nepali-minimalist.jpg"})]),
  section("filters","Categories","cards",{},roomCategories.map(x=>item(x.id,x.label))),
  section("room-collection","Browse by room","cards",{},rooms.map(roomItem)),
  section("design-styles","Design Styles","cards",{body:"See how different styles change a living room."},roomStyle("living-room").map(x=>styleItem(x,"/rooms/living-room/style/"))),
]);
const allRooms=[...rooms,{id:"laundry-room",title:"Laundry Room",description:"Plan a place to sort, wash, dry and fold clothes without blocking the door.",galleryImages:[]}];
const expectedRoutes=new Set(Object.keys(require("../.next/prerender-manifest.json").routes).filter(x=>!x.startsWith("/_")));
for(const room of allRooms) {
  const base="/rooms/"+room.id, styles=roomStyle(room.id), locations=roomData.locationsByRoom[room.id] || fallbackLocations;
  page(base,room.title+" Designs",[
    section("intro",room.title+" Designs","text",{body:room.description}),
    ...(room.galleryImages.length?[section("gallery",room.title+" Gallery","gallery",{},photos(room.galleryImages.map((image,i)=>({image,alt:room.title+" design "+(i+1)}))))]:[]),
    section("by-style","By Style","cards",{},styles.map(x=>styleItem(x,base+"/style/"))),
    section("by-location","By Location","cards",{},locations.map((x,i)=>item(x.slug,x.title,{
      body:x.detail,media:fallbackLocationImages[i%fallbackLocationImages.length],
      link_url:roomData.locationsByRoom[room.id]?base+"/location/"+x.slug:"/design-ideas/location/"+x.slug.split("-")[0]
    }))),
  ],room.description);
  for(const [type, collection] of [["style",styles],["location",roomData.locationsByRoom[room.id]||[]]]) {
    for(const x of collection) {
      const url=base+"/"+type+"/"+x.slug;
      if(!expectedRoutes.has(url)) continue;
      page(url,x.title+" · "+room.title,[
        section("intro",x.title,"hero",{body:x.description,media:x.image,cta_url:base+"#by-"+type}),
        section("gallery",type==="style"?"Spaces in this style":"Spaces in this location","gallery",{},photos(x.gallery||[])),
        section("related","Related "+type+"s","cards",{},collection.filter(z=>z.slug!==x.slug).slice(0,3).map(z=>styleItem(z,base+"/"+type+"/"))),
      ],x.description);
    }
  }
}

const ideaOrder=variable("app/design-ideas/ideas-gallery.tsx","order");
const priority=id=>ideaOrder.includes(id)?ideaOrder.indexOf(id):ideaOrder.length;
page("/design-ideas","Design Ideas",[
  section("hero","Design Ideas","hero",{eyebrow:"Interior inspiration",body:"Browse by room or start with a colour, a material or a place in Nepal."},ideas.filter(x=>["1","3","8"].includes(x.id)).map(ideaItem)),
  section("filters","Idea type","cards",{},designIdeasCategories.map(x=>item(x.id,x.label))),
  section("gallery","Inspiration gallery","gallery",{},[...ideas].sort((a,b)=>priority(a.id)-priority(b.id)).map(ideaItem)),
]);
for(const x of ideas) {
  const related=ideas.filter(y=>x.id!==y.id&&(x.room===y.room||x.style&&x.style===y.style||x.location&&x.location===y.location));
  page("/design-ideas/"+x.id,x.title,[
    section("hero",x.title,"hero",{body:x.description,media:x.src,cta_label:"Room designs",cta_url:"/rooms/"+x.room},[item("back","Design Ideas",{link_url:"/design-ideas"}),...["style","location"].filter(k=>x[k]).map(k=>item(k,x[k],{link_url:"/design-ideas/"+k+"/"+x[k]}))]),
    ...(x.palette?[section("palette","Materials and colours","cards",{},x.palette.map(([name,colour],i)=>item("colour-"+i,name,{label:colour})))]:[]),
    section("related","Related design ideas","gallery",{},related.map(ideaItem)),
  ],x.description);
}
for(const key of ["style","location"]) for(const val of [...new Set(ideas.map(x=>x[key]).filter(Boolean))]) {
  const group=ideas.filter(x=>x[key]===val), first=group[0];
  page("/design-ideas/"+key+"/"+val,first.title,[
    section("intro",first.title,"hero",{body:first.description,cta_label:"Back to Design Ideas",cta_url:"/design-ideas"}),
    section("gallery",first.title+" Collection","gallery",{},group.map(ideaItem)),
  ],first.description);
}
const pricingFile="app/pricing/page.tsx";
const packageFile="app/packages/page.tsx";
const packageArrays=nodes(packageFile,n=>ts.isArrayLiteralExpression(n)&&n.elements.length>0&&ts.isObjectLiteralExpression(n.elements[0])).map(literal);
const packItems=(list)=>list.map(x=>item(slug(x.name),x.name,{label:x.final_price||x.price,body:x.description+"\n\n"+x.features.join("\n"),link_url:"/contact",extra_label:x.popular||x.featured?"Popular":""}));
page("/pricing","Pricing Options",[section("intro","Pricing Options","text",{body:copy(pricingFile,["p"])[0]}),section("pricing","Pricing options","cards",{cta_label:"Request a quote",cta_url:"/contact"},packItems(variable(pricingFile,"FALLBACK_PACKAGES")))]);
page("/packages","Design Packages",[section("intro","Design Packages","text",{body:copy(packageFile,["p"])[0]}),section("packages","Design Packages","cards",{cta_label:"Discuss this package",cta_url:"/contact"},packItems(packageArrays.find(x=>x[0].name))),section("process","How It Works","steps",{body:"From your first meeting to the day we hand over the keys."},packageArrays.find(x=>x[0].step).map(x=>item(slug(x.title),x.title,{body:x.description,label:x.step})))]);
page("/contact","Contact",[
  section("intro","Tell us about your project.","contact_info",{eyebrow:"Book a consultation",body:"Choose a date that works for you. We’ll get in touch to confirm a time and any fees."},[item("visit","Visit",{body:consultation.studioAddress}),item("reach-us","Reach us",{body:consultation.studioEmail})]),
  section("appointment","Request an appointment","form",{body:"We’ll confirm the amount before the visit. "+consultation.visitFee},[...fromStrings(consultation.meetingTypes,"meeting"),...fromStrings(consultation.projectTypes,"project"),...fromStrings(["Full name","Phone","Email (optional)","Project type","Choose your project","Site address","Project location","Preferred date","Project details (optional)","Rooms, budget, timing or ideas you like"],"field")]),
  section("confirmation","Request received","text",{body:"We’ll contact you to confirm the date, time and any fees.",cta_label:"Browse design ideas",cta_url:"/design-ideas"}),
]);
for(const register of [false,true]) page(register?"/register":"/login",register?"Create an account":"Log in",[
  section("access",register?"Create an account":"Log in","form",{eyebrow:"Sajawat Interiors",media:register?"/images/hero-interior-right-1.png":"/images/hero-interior-left-1.png",body:register?"Keep your consultation requests in one place.":"View your consultation requests and plan your next visit."},fromStrings([...(register?["Full name"]:[]),"Email address","Password",...(register?["Use at least 12 characters."]:[])],"field"))
]);
page("/account","My account",[section("requests","Consultation requests","text",{body:"You haven’t requested a consultation yet. Requests you make while logged in will appear here.",cta_label:"Book a consultation",cta_url:"/contact"}),section("browse","Browse design ideas","cards",{media:"/design-ideas/nepali-minimalist.jpg",cta_label:"Browse design ideas",cta_url:"/design-ideas"})]);
page("/dashboard","Dashboard redirect",[section("redirect","My account","generic",{cta_url:"/account"})]);
page("/admin/leads","Staff sign in",[section("login","Staff sign in","form",{},fromStrings(["Staff password","View enquiries","Consultation enquiries","Sign out"],"label"))]);

// Shared header/footer navigation, including mega-menu thumbnails.
const navFile="components/mega-menu-header-export.tsx";
const navCode=fs.readFileSync(navFile,"utf8").replace(/import[^\n]+\n/g,"").split("export function Header")[0];
const js=ts.transpileModule(navCode+"\nreturn navigation;",{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;
const nav=new Function("rooms","designIdeasItems",js)(rooms,ideas);
const navigation=nav.map(n=>({key:slug(n.label),label:n.label,url:n.href,media:n.image,children:n.columns.map(col=>({key:slug(col.heading),label:col.heading,url:n.href,children:col.links.map((l,i)=>({key:slug(l.label)+"-"+i,label:l.label,url:l.href,media:l.image}))}))}));
navigation.push({key:"about",label:"About",url:"/about"},{key:"contact",label:"Contact",url:"/contact"});
const footer=[["Rooms","/rooms"],["Services","/services"],["Design Ideas","/design-ideas"],["About","/about"],["Staff sign in","/admin/leads"]].map(([label,url])=>({key:slug(label),label,url}));
const catalog={site:{name:"Sajawat Interiors",address:consultation.studioAddress,email:consultation.studioEmail,logo:"/images/sajawat-logo.png",favicon:"/images/sajawat-logo.png",default_seo_title:"Sajawat Interiors | Pokhara",default_seo_description:"Sajawat Interiors designs and furnishes homes, offices, cafés and hotels in Pokhara, Nepal. Browse rooms and book a consultation.",footer_note:"© 2026 Sajawat Interiors"},timeline,payments,packages:pricingData.packages,services,pages,navigation:{main:navigation,footer},
  media:[],posters:{"/videos/rooms-hero.mp4":"/design-ideas/nepali-minimalist.jpg"}};
const media = new Set();
// Match the image shown by InteriorImage when its remote source is unavailable.
const serviceFallbacks = variable("components/ui/asymmetric-grid.tsx", "collections");
for (const entry of pages) {
  const [, area, id] = entry.path.split("/");
  if (area !== "rooms" && area !== "services") continue;
  const room = allRooms.find(r => r.id === id);
  const roomFallbacks = [...(room?.galleryImages || []), "/design-ideas/nepali-minimalist.jpg",
    "/design-ideas/mongolian-modern.jpg", "/design-ideas/newari-fusion.jpg", "/design-ideas/nepali-biophilic.jpg"];
  const type = id === "office-workspace" ? "workspace" :
    ["hospitality-cafe", "retail-design"].includes(id) ? "hospitality" : "home";
  for (const block of entry.sections) {
    if (block.media?.startsWith("https://")) block.fallback = roomFallbacks[0];
    const fallbacks = area === "services" ? serviceFallbacks[type] :
      block.key === "by-style" ? fallbackLocationImages : roomFallbacks;
    block.items.forEach((entry, index) => {
      if (entry.media?.startsWith("https://")) {
        const offset = block.key === "related" ? 1 : 0;
        entry.fallback = fallbacks[(index + offset) % fallbacks.length];
      }
    });
  }
}
function collect(value) {
  if(typeof value==="string"&&(/^(\/images\/|\/design-ideas\/|\/videos\/|https:\/\/images\.unsplash\.com\/)/.test(value))&&(/\.(png|jpg|jpeg|webp|svg|mp4|webm)(\?|$)/i.test(value)||value.startsWith("https://images.unsplash.com/"))) media.add(value);
  else if(value&&typeof value==="object") Object.values(value).forEach(collect);
}
collect(catalog);
catalog.media=[...media];
const missing=[...expectedRoutes].filter(url=>!pages.some(p=>p.path===url));
const invalidLocal=[...media].filter(p=>p.startsWith("/")&&!fs.existsSync("public"+p));
if(missing.length) throw Error("Missing built routes: "+missing.join(", "));
if(invalidLocal.length) console.warn("Missing source media",invalidLocal);
if(new Set(pages.map(p=>p.key)).size!==pages.length) throw Error("Duplicate page key");
const output=process.argv[2] || "out/frontend-cms-catalog.json";
fs.mkdirSync(path.dirname(output),{recursive:true});
fs.writeFileSync(output,JSON.stringify(catalog,null,2));
console.log({pages:pages.length, sections:pages.reduce((n,p)=>n+p.sections.length,0),items:pages.reduce((n,p)=>n+p.sections.reduce((m,s)=>m+s.items.length,0),0),local:[...media].filter(p=>p.startsWith("/")).length,remote:[...media].filter(p=>p.startsWith("https:")).length,missingRoutes:missing});
