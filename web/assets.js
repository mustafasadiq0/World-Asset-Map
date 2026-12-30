// One line per country or territory: code | name | picture | category | asset | why | status note (optional)
// Categories: E oil & gas, M metals & minerals, F farms & forests, S sea life & fishing, N wild nature, I industry & technology, T trade, finance & location, H tourism & heritage
const ASSETS=`
USA|United States|chip|I|Technology and research|Its chip designers, software firms and universities set the pace for the world economy, on top of huge oil and gas output.
CAN|Canada|oil|E|Oil sands|Alberta's oil sands hold most of one of the world's largest crude reserves, and crude is the top export.
MEX|Mexico|car|I|Car manufacturing|Cars, trucks and parts built for North America are the leading exports.
GTM|Guatemala|coffee|F|Highland coffee|Volcanic slopes grow coffee that has anchored farming and exports for generations.
BLZ|Belize|reef|N|Barrier reef|The longest reef in the Americas draws divers, shelters fisheries and guards the coast.
SLV|El Salvador|shirt|I|Garment making|Clothing is the country's largest export.
HND|Honduras|coffee|F|Coffee|One of Central America's biggest coffee growers, with thousands of small farms relying on it.
NIC|Nicaragua|gold|M|Gold|Gold ranks with clothing and beef among the top exports.
CRI|Costa Rica|frog|N|Cloud forests and wildlife|Protected forests hold a remarkable share of the planet's species and underpin its tourism.
PAN|Panama|canal|T|Panama Canal|The shortcut between the Atlantic and the Pacific, and the core of its service economy.
CUB|Cuba|cigar|F|Tobacco and cigars|Hand-rolled cigars are the best-known and among the most valuable exports.
JAM|Jamaica|beach|H|Beaches and tourism|Visitors are the main source of foreign income, ahead of bauxite and alumina.
HTI|Haiti|shirt|I|Garment making|Sewn clothing makes up most of its exports.
DOM|Dominican Republic|beach|H|Beach tourism|The Caribbean's most visited country lives largely on its coast.
BHS|Bahamas|beach|H|Islands and clear water|Tourism in its hundreds of islands is the main employer.
TCA|Turks and Caicos Islands|beach|H|Grace Bay beaches|Luxury beach tourism carries the economy.
CYM|Cayman Islands|bank|T|Offshore finance|One of the world's main homes for investment funds.
BMU|Bermuda|bank|T|Insurance industry|A global center for reinsurance, the insurance that insurers buy.
PRI|Puerto Rico|pill|I|Medicine manufacturing|Pharmaceutical plants produce most of its exports.
VIR|U.S. Virgin Islands|beach|H|Beaches and cruise ports|Cruise and beach visitors drive the economy.
VGB|British Virgin Islands|sail|H|Sailing waters|Sheltered channels make it a yacht-charter capital, alongside company registration.
AIA|Anguilla|web:.ai|I|The .ai web address|Registrations of its country domain, .ai, bring in a large share of public income.
MAF|Saint Martin|beach|H|Beaches|Tourism dominates the French side of the island.
SXM|Sint Maarten|ship|H|Cruise port|Its harbor and seaside airport feed a tourism economy.
BLM|Saint Barthélemy|sail|H|Luxury yachting|High-end villas and yachts support the island.
KNA|Saint Kitts and Nevis|passport|T|Citizenship program|It pioneered citizenship by investment, a major source of state income beside tourism.
ATG|Antigua and Barbuda|sail|H|Harbors and sailing|English Harbor and its beaches support a tourism economy.
MSR|Montserrat|volcano|N|Soufrière Hills volcano|The volcano reshaped the island and now supplies its sand exports and visitors.
GLP|Guadeloupe|banana|F|Bananas|Bananas, with sugar and rum, lead farm exports.|Overseas region of France.
DMA|Dominica|falls|N|Rainforest, rivers and hot springs|The "Nature Island" trades on wild scenery and geothermal heat.
MTQ|Martinique|rum|F|Rhum agricole|Cane rum with its own protected label of origin is its signature product.|Overseas region of France.
LCA|Saint Lucia|pitons|H|The Pitons|Twin volcanic peaks, a World Heritage site, headline its tourism.
VCT|Saint Vincent and the Grenadines|sail|H|Grenadines sailing|A chain of small islands draws yachts and resorts.
BRB|Barbados|rum|H|Rum and beaches|The home of the oldest rum distilleries, with tourism as the main earner.
GRD|Grenada|nutmeg|F|Nutmeg|The "Isle of Spice" even puts nutmeg on its flag.
TTO|Trinidad and Tobago|gas|E|Natural gas|Gas, ammonia and methanol made it the Caribbean's industrial power.
ABW|Aruba|beach|H|Beaches|Tourism is by far the largest part of the economy.|Country within the Kingdom of the Netherlands.
CUW|Curaçao|ship|T|Deep natural harbor|Willemstad's harbor built its trade, oil refining and cruise business.|Country within the Kingdom of the Netherlands.
NLY|Caribbean Netherlands|reef|N|Bonaire's reefs|A protected ring of coral makes Bonaire a leading shore-diving spot.|Bonaire, Sint Eustatius and Saba, special municipalities of the Netherlands.
SPM|Saint Pierre and Miquelon|lobster|S|Lobster and crab|Shellfish replaced the old cod trade as the main export.|Territory of France.
GRL|Greenland|shrimp|S|Shrimp and halibut|Fish and shellfish make up nearly all exports, above large untapped minerals.|Self-governing territory of Denmark.
USG|Guantánamo Bay|base|T|Naval base|A deep, sheltered bay held as a US naval station.|Leased to the United States; Cuba disputes the lease.
BJN|Bajo Nuevo Bank|reef|N|Coral bank|Reef and fishing grounds around a few tiny cays.|Administered by Colombia; also claimed by others.
SER|Serranilla Bank|reef|N|Coral bank|Reef and fishing grounds around a few tiny cays.|Administered by Colombia; also claimed by others.
COL|Colombia|coffee|F|Coffee|Mountain arabica is the national emblem, though oil and coal earn more abroad.
VEN|Venezuela|oil|E|Crude oil|It reports the largest proven oil reserves of any country.
GUY|Guyana|rig|E|Offshore oil|Finds in the Stabroek block turned it into one of the fastest-growing economies.
SUR|Suriname|gold|M|Gold|Gold makes up most exports, with offshore oil on the way.
GUF|French Guiana|rocket|I|Guiana Space Centre|Europe's spaceport sits at Kourou, close to the equator.|Overseas region of France.
ECU|Ecuador|banana|F|Bananas|The world's largest banana exporter, also strong in oil and shrimp.
PER|Peru|ore:c8693a|M|Copper|Among the top copper producers, with Machu Picchu as its cultural treasure.
BRA|Brazil|forest|N|Amazon rainforest|It holds the greater part of the world's largest rainforest, beside vast soy, oil and iron output.
BOL|Bolivia|ore:e9eef0|M|Lithium and other minerals|The Uyuni salt flat lies over one of the largest known lithium resources.
PRY|Paraguay|dam|I|Itaipú hydropower|Its half of one of the largest dams on Earth powers the country and sells the surplus.
URY|Uruguay|cattle|F|Cattle and grassland|There are several cattle for each person, and beef is a top export.
ARG|Argentina|soy|F|Pampas farmland|Soy, corn and beef from the Pampas lead exports.
CHL|Chile|ore:c8693a|M|Copper|The world's largest copper producer.
SPI|Southern Patagonian Ice Field|glacier|N|Fresh water in ice|The largest ice mass in the southern hemisphere outside Antarctica.|Part of the Chile-Argentina border here is not yet drawn.
FLK|Falkland Islands|squid|S|Squid fishery|Fishing licenses and squid are the largest source of income.|UK overseas territory; also claimed by Argentina.
SGS|South Georgia and the South Sandwich Islands|penguin|N|Penguin and seal colonies|Vast king penguin colonies and rich, tightly managed seas.|UK overseas territory; also claimed by Argentina.
BRI|Brazilian Island|forest|N|River woodland|An uninhabited island where the Uruguay and Quaraí rivers meet.|Claimed by Brazil and Uruguay.
CLP|Clipperton Island|tuna|S|Tuna waters|A lone atoll that gives France a wide fishing zone.|Possession of France.
GBR|United Kingdom|bank|T|Financial services|London is one of the world's two leading financial centers.
IRL|Ireland|pill|I|Medicines and tech hubs|Vaccines and medicines are its top exports.
IMN|Isle of Man|bank|T|Finance and online business|Insurance, banking and e-gaming lead the economy.|Crown dependency of the UK.
JEY|Jersey|bank|T|Offshore finance|Banking, funds and trusts are the largest sector.|Crown dependency of the UK.
GGY|Guernsey|bank|T|Offshore finance|Funds and captive insurance are the largest sector.|Crown dependency of the UK.
FRA|France|plane|I|Aerospace|Airliners are its top export, alongside unmatched tourism, wine and luxury goods.
MCO|Monaco|casino|T|Wealth and Monte Carlo|Banking, property and the casino quarter fill two square kilometers.
AND|Andorra|ski|H|Ski slopes and shopping|Mountain resorts and low-tax shops bring millions of visitors.
ESP|Spain|beach|H|Tourism|Among the most visited countries on Earth.
PRT|Portugal|cork|F|Cork oak forests|It produces about half of the world's cork.
GIB|Gibraltar|strait|T|Command of the Strait|The Rock overlooks the only natural way into the Mediterranean.|UK overseas territory; also claimed by Spain.
ITA|Italy|colosseum|H|Art and ancient heritage|It has more World Heritage sites than any other country.
VAT|Vatican City|dome|H|St Peter's and its art|The seat of the Catholic Church and one of the great art collections.
SMR|San Marino|castle|H|Mountaintop towers|One of the oldest republics, known for its three towers on Mount Titano.
MLT|Malta|strait|T|Grand Harbor|A deep harbor in mid-Mediterranean built its shipping, trade and tourism.
CHE|Switzerland|bank|T|Banking and precision industry|A center of private wealth, medicines and watches.
LIE|Liechtenstein|gear|I|Precision industry|Per person, one of the most industrial places in the world.
AUT|Austria|ski|H|Alps|Winter and summer tourism in the mountains, beside strong engineering.
DEU|Germany|car|I|Car engineering|Vehicles and parts are its largest export.
NLD|Netherlands|chipm|I|Chip-making machines|ASML is the only maker of the most advanced lithography machines.
BEL|Belgium|crane|T|Port of Antwerp-Bruges|Europe's second-busiest port, with a major chemical cluster.
LUX|Luxembourg|bank|T|Investment funds|Europe's largest fund center.
DNK|Denmark|pill|I|Medicines|Diabetes and weight-loss drugs reshaped its economy, with wind power and shipping close behind.
FRO|Faroe Islands|fish:7f9fb5|S|Salmon and fishing|Fish makes up almost all exports.|Self-governing territory of Denmark.
ISL|Iceland|geyser|E|Geothermal energy|Underground heat warms its homes and helps power its aluminum smelters.
NOR|Norway|rig|E|Offshore oil and gas|North Sea wells filled the world's largest sovereign wealth fund.
NSV|Svalbard|bear|N|Arctic wilderness|Polar bears, glaciers and a global seed vault.|Norwegian sovereignty under the 1920 Svalbard Treaty.
NJM|Jan Mayen|volcano|N|Beerenberg volcano|The northernmost active volcano above sea level.|Part of Norway.
SWE|Sweden|gear|I|Engineering and innovation|Vehicles, machinery and tech firms lead, supported by iron ore and forests.
FIN|Finland|timber|F|Forests|Trees cover about three quarters of the land and feed its paper and pulp mills.
ALD|Åland|ship|T|Shipping and ferries|Baltic ferry lines are the backbone of the islands.|Autonomous region of Finland.
EST|Estonia|laptop|I|Digital state|Nearly all public services run online, and start-ups thrive.
LVA|Latvia|timber|F|Forests|Wood is the leading export, and half the land is forest.
LTU|Lithuania|laser|I|Lasers and high-tech industry|Its laser makers sell to leading labs worldwide.
POL|Poland|gear|I|Manufacturing|Vehicle parts, batteries and furniture make it Central Europe's factory floor.
CZE|Czechia|car|I|Car industry|Cars and parts are the top exports.
SVK|Slovakia|car|I|Car industry|It builds more cars per person than any other country.
HUN|Hungary|battery|I|Cars and batteries|Car plants and battery factories lead exports.
SVN|Slovenia|pill|I|Medicines|Packaged medicines are its largest export.
HRV|Croatia|beach|H|Adriatic coast|More than a thousand islands support a large tourism sector.
BIH|Bosnia and Herzegovina|bridge|H|Rivers and Mostar's old bridge|Mountain rivers supply power exports; the bridge is its emblem.
MNE|Montenegro|beach|H|Bay of Kotor and coast|Tourism is the largest earner.
SRB|Serbia|ore:c8693a|M|Copper|The Bor mines make it one of Europe's leading copper producers.
KOS|Kosovo|ore:5a4a3c|M|Lignite and metals|It sits on some of Europe's largest lignite reserves.|Declared independence in 2008; not recognized by Serbia or a number of other states.
MKD|North Macedonia|lake|N|Lake Ohrid|One of the oldest lakes in Europe, with species found nowhere else.
ALB|Albania|dam|I|Hydropower|Rivers supply nearly all of its home-produced electricity.
GRC|Greece|ship|T|Merchant shipping|Greek owners control the largest merchant fleet in the world, next to an ancient heritage.
BGR|Bulgaria|rose|F|Rose oil|The Rose Valley is a leading source of the oil used in perfume.
ROU|Romania|wheat|F|Black-soil farmland|One of the European Union's largest grain growers.
MDA|Moldova|wine|F|Vineyards|Among the highest vineyard density in the world and enormous wine cellars.
UKR|Ukraine|wheat|F|Black-soil farmland|Its chernozem feeds much of the world with grain and sunflower oil.|Crimea is shown as Ukraine, as the UN General Assembly recognizes; Russia has occupied it since 2014 and holds other areas.
BLR|Belarus|ore:d98a7a|M|Potash|Potash fertilizer from Soligorsk is a leading export.
RUS|Russia|gas|E|Natural gas and oil|It holds the largest proven gas reserves in the world.
AKD|Akrotiri and Dhekelia|base|T|Military bases|Airfield and listening posts near the Middle East.|UK sovereign base areas on Cyprus.
CYP|Cyprus|ship|T|Shipping and services|Ship management, finance and tourism lead the economy.
CYN|Northern Cyprus|citrus|F|Citrus groves|Oranges from Güzelyurt are a traditional export.|Recognized only by Turkey; internationally regarded as part of Cyprus.
CNM|Cyprus UN buffer zone|dove|N|Accidental nature reserve|Decades without building left a refuge for wildlife.|Patrolled by UN peacekeepers.
TUR|Türkiye (Turkey)|strait|T|The Straits|The Bosporus and Dardanelles link the Black Sea to the Mediterranean.
GEO|Georgia|wine|F|Wine|Winemaking here goes back about 8,000 years.
ARM|Armenia|ore:c8693a|M|Copper and molybdenum|Mining, led by the Kajaran deposit, is a main export earner.
AZE|Azerbaijan|rig|E|Caspian oil and gas|Oil and gas make up the great majority of exports.
SYR|Syria|olive|F|Olive groves|Olive oil is among its main exports.|The Golan Heights are shown as Syria, as the UN recognizes; Israel has occupied them since 1967.
LBN|Lebanon|cedar|N|Cedars|The tree on its flag stands for its mountains, water and ancient trade.
ISR|Israel|chip|I|High technology|Chips, software and cybersecurity lead exports.
PSX|Palestine|olive|F|Olive groves|Olive trees cover much of its farmland and support many thousands of families.|West Bank with East Jerusalem, and Gaza. UN observer state; under Israeli occupation.
JOR|Jordan|petra|H|Petra|The rock-cut Nabataean city leads its tourism; phosphate and potash lead mining.
IRQ|Iraq|oil|E|Crude oil|Southern giants such as Rumaila fund nearly the whole state budget.
KWT|Kuwait|oil|E|Crude oil|Burgan is one of the largest oilfields ever found.
SAU|Saudi Arabia|oil|E|Crude oil|Ghawar is the largest conventional oilfield in the world.
BHR|Bahrain|ingot:cfd6da|I|Aluminum and refining|It runs one of the largest aluminum smelters in the world.
QAT|Qatar|lng|E|Liquefied natural gas|Its share of the North Field, the largest gas field, makes it a top LNG exporter.
ARE|United Arab Emirates|oil|E|Oil, and what it built|Abu Dhabi's oil paid for a global hub of trade, ports and aviation.
OMN|Oman|oil|E|Crude oil and gas|Hydrocarbons are the main export and source of state income.
YEM|Yemen|dragon|N|Socotra and the Bab el-Mandeb|Dragon-blood trees grow only on Socotra; the mainland overlooks a vital strait.
IRN|Iran|gas|E|Natural gas|It has the second-largest proven gas reserves.
AFG|Afghanistan|gem:2747b8|M|Untapped minerals|Copper, lithium, rare earths and the famous lapis lazuli.
TKM|Turkmenistan|gas|E|Natural gas|Galkynysh is one of the largest gas fields in the world.
UZB|Uzbekistan|gold|M|Gold|Muruntau is one of the largest open-pit gold mines.
KAZ|Kazakhstan|oil|E|Crude oil|Caspian fields lead exports; it is also the top uranium producer.
KAB|Baikonur|rocket|I|Baikonur Cosmodrome|The world's first spaceport, where Gagarin took off.|In Kazakhstan, leased to Russia.
KGZ|Kyrgyzstan|gold|M|Gold|The Kumtor mine alone is a large part of the economy.
TJK|Tajikistan|dam|I|Mountain hydropower|Pamir rivers hold enormous potential and drive its aluminum plant.
PAK|Pakistan|cotton|F|Cotton and textiles|Fabric and clothing earn more than half of exports.|The line with India in Kashmir is a line of control, not an agreed border.
KAS|Siachen Glacier|glacier|N|Glacier ice|One of the longest glaciers outside the polar regions.|Held by India; disputed with Pakistan.
IND|India|laptop|I|Software and IT services|Its skilled workforce runs technology for companies around the world.|Kashmir is divided by lines of control, shown dashed.
NPL|Nepal|everest|N|Himalaya and Everest|Eight of the world's ten highest peaks.
BTN|Bhutan|dam|I|Hydropower|Electricity sold to India is a main source of income.
BGD|Bangladesh|shirt|I|Garment making|The second-largest clothing exporter in the world.
LKA|Sri Lanka|tea|F|Ceylon tea|Highland tea is its best-known export, with clothing and gems.
MDV|Maldives|beach|H|Coral atolls|Island resorts are the main source of income.
IOT|British Indian Ocean Territory|base|T|Diego Garcia|A remote joint UK-US base in the middle of the Indian Ocean.|Sovereignty is subject to an agreement with Mauritius.
MMR|Myanmar|gem:d0213f|M|Jade and rubies|The main source of the world's finest jade and rubies, along with rare earths.
THA|Thailand|temple|H|Tourism and temples|One of the most visited countries in Asia, with strong car and electronics industries.
LAO|Laos|dam|I|Mekong hydropower|Power sold to its neighbors is the top export.
KHM|Cambodia|angkor|H|Angkor|The largest religious monument in the world draws its visitors.
VNM|Vietnam|phone|I|Electronics manufacturing|Phones and electronics lead exports.
MYS|Malaysia|chip|I|Chip packaging|A key stop in the global chip supply chain, plus palm oil and gas.
SGP|Singapore|crane|T|Port and finance|The busiest transshipment port in the world.
BRN|Brunei|rig|E|Oil and gas|Hydrocarbons account for most exports.
IDN|Indonesia|ore:7fa58b|M|Nickel|The world's largest nickel producer, with coal and palm oil also vast.
TLS|Timor-Leste|rig|E|Offshore oil and gas|Petroleum income built the fund that pays most of the state budget.
PHL|Philippines|chip|I|Electronics assembly|Chips and electronics are the main goods export.
PGA|Spratly Islands|tuna|S|Fishing grounds and sea lanes|Reefs beside one of the busiest shipping routes.|Claimed wholly or partly by six governments.
SCR|Scarborough Shoal|fish:7f9fb5|S|Fishing lagoon|A sheltered lagoon used by generations of fishers.|Claimed by the Philippines, China and Taiwan.
CHN|China|factory|I|Manufacturing|It makes close to a third of the world's manufactured goods.
HKG|Hong Kong|skyline|T|Financial center|A leading stock market and gateway to mainland China.|Special administrative region of China.
MAC|Macao|casino|T|Casinos|The largest gambling center by revenue.|Special administrative region of China.
TWN|Taiwan|chip|I|Advanced semiconductors|It makes the great majority of the world's most advanced chips.|Self-governed; claimed by the People's Republic of China.
MNG|Mongolia|ore:c8693a|M|Copper and coal|Oyu Tolgoi is one of the largest copper-gold deposits.
PRK|North Korea|ore:3b3f45|M|Coal and minerals|Large coal, iron and magnesite deposits.
KOR|South Korea|chip|I|Memory chips|The leading maker of memory chips.
JPN|Japan|car|I|Cars and precision machinery|Vehicles are its largest export.
EGY|Egypt|pyramid|H|Pyramids and the Nile|Ancient Egypt draws its visitors; the Suez Canal is its other great earner.|The Halayib Triangle is also claimed by Sudan.
LBY|Libya|oil|E|Crude oil|The largest proven oil reserves in Africa.
TUN|Tunisia|olive|F|Olive oil|One of the largest olive oil producers outside the European Union.
DZA|Algeria|gas|E|Natural gas|A major gas supplier to southern Europe.
MAR|Morocco|ore:cbb68a|M|Phosphate|It controls about 70% of known phosphate rock reserves, counting Western Sahara.
SAH|Western Sahara|ore:cbb68a|M|Phosphate|The Bou Craa mine and rich fishing waters.|On the UN list of non-self-governing territories; mostly administered by Morocco, partly by the Sahrawi Republic.
MRT|Mauritania|train|M|Iron ore|Trains more than two kilometers long carry ore from the Sahara to the coast.
MLI|Mali|gold|M|Gold|Gold makes up most of its exports.
NER|Niger|ore:b7d63a|M|Uranium|High-grade uranium mines in the Aïr region.
TCD|Chad|oil|E|Crude oil|Oil from the south leads exports.
SDN|Sudan|gold|M|Gold|Gold became the main export after South Sudan left with most of the oil; it also grows most of the world's gum arabic.
SDS|South Sudan|oil|E|Crude oil|Oil provides nearly all state income.
BRT|Bir Tawil|dune|N|Open desert|A patch of desert that neither Egypt nor Sudan claims.|Claimed by no state.
ERI|Eritrea|ore:c8693a|M|Copper, zinc and gold|The Bisha mine leads exports.
DJI|Djibouti|crane|T|Red Sea port|It handles nearly all of Ethiopia's sea trade beside the Bab el-Mandeb.
ETH|Ethiopia|coffee|F|Coffee|The birthplace of arabica, and still a top export.
SOL|Somaliland|crane|T|Port of Berbera|A Gulf of Aden port that also ships livestock to Arabia.|Self-declared in 1991; widely regarded as part of Somalia.
SOM|Somalia|camel|F|Livestock|Camels, sheep and goats are the main export.
KEN|Kenya|elephant|N|Savanna wildlife|Safari parks lead its tourism, beside tea and flowers.
UGA|Uganda|gorilla|N|Mountain gorillas and coffee|About half of all mountain gorillas live here; coffee is the leading crop.
RWA|Rwanda|gorilla|N|Mountain gorillas|Gorilla trekking is the heart of its tourism.
BDI|Burundi|coffee|F|Coffee|Coffee supports a large share of farming families.
TZA|Tanzania|kili|N|Serengeti and Kilimanjaro|The great migration and Africa's highest peak; gold is the top export.
COD|Democratic Republic of the Congo|ore:2f66c4|M|Cobalt and copper|It mines well over half of the world's cobalt.
COG|Republic of the Congo|rig|E|Offshore oil|Crude oil dominates exports.
CAF|Central African Republic|gem:bfe9f7|M|Diamonds and forest|Alluvial diamonds, gold and timber lead exports.
CMR|Cameroon|cocoa|F|Cocoa and forest|A major cocoa grower with oil and timber.
GNQ|Equatorial Guinea|rig|E|Offshore oil and gas|Oil and gas are nearly all of its exports.
GAB|Gabon|forest|N|Rainforest|Forest covers nearly nine tenths of the land, with oil and manganese beneath.
STP|São Tomé and Príncipe|cocoa|F|Cocoa|The old "chocolate islands" still rely on cocoa.
NGA|Nigeria|oil|E|Crude oil|One of Africa's top oil producers, from the Niger Delta.
BEN|Benin|cotton|F|Cotton|One of Africa's largest cotton growers.
TGO|Togo|ore:cbb68a|M|Phosphate and Lomé port|Phosphate mines and a deep-water port lead the economy.
GHA|Ghana|gold|M|Gold|Among Africa's largest gold producers, with cocoa next.
BFA|Burkina Faso|gold|M|Gold|Gold is by far the top export.
CIV|Côte d'Ivoire|cocoa|F|Cocoa|The world's largest cocoa grower.
LBR|Liberia|rubber|F|Rubber and iron ore|Rubber plantations shaped its economy; mining now leads with them.
SLE|Sierra Leone|gem:bfe9f7|M|Diamonds and iron ore|Diamonds made it known; iron and titanium ores now lead exports.
GIN|Guinea|ore:b5482e|M|Bauxite|The largest bauxite reserves in the world, plus Simandou iron ore.
GNB|Guinea-Bissau|cashew|F|Cashew nuts|Cashews are nearly all of its exports.
SEN|Senegal|gold|M|Gold, fish and new oil|Gold leads exports; offshore oil and gas began flowing in 2024.
GMB|Gambia|peanut|F|Groundnuts and the river|Peanuts are the traditional crop along the river that defines the country.
CPV|Cabo Verde|beach|H|Island tourism|Sun and beaches bring about a quarter of national income.
AGO|Angola|rig|E|Offshore oil|Crude oil leads exports, followed by diamonds.
ZMB|Zambia|ore:c8693a|M|Copper|Copper makes up most exports.
MWI|Malawi|tobacco|F|Tobacco|Tobacco is the largest export.
MOZ|Mozambique|gas|E|Natural gas and coal|The Rovuma Basin holds huge offshore gas fields.
ZWE|Zimbabwe|gold|M|Gold and platinum|Metals from the Great Dyke and gold lead exports.
BWA|Botswana|gem:bfe9f7|M|Diamonds|Diamonds lifted it from one of the poorest countries to middle income.
NAM|Namibia|ore:b7d63a|M|Uranium and diamonds|One of the top uranium producers, with rich marine diamonds.
ZAF|South Africa|ingot:e3e7ea|M|Platinum and gold|It holds most of the world's platinum-group metals.
LSO|Lesotho|falls|N|Highland water|The "white gold" piped to South Africa, beside diamonds and textiles.
SWZ|Eswatini|sugar|F|Sugar|Sugar and the drink concentrates made with it lead exports.
MDG|Madagascar|vanilla|F|Vanilla|It grows most of the world's natural vanilla.
MUS|Mauritius|beach|H|Tourism and services|Lagoons and an offshore finance sector replaced sugar.
REU|Réunion|sugar|F|Sugar cane|Cane fields around an active volcano supply the main export.|Overseas region of France.
MYT|Mayotte|flower:f2d23c|F|Lagoon and ylang-ylang|A vast double-barrier lagoon and perfume flowers.|Overseas region of France; claimed by the Comoros.
COM|Comoros|clove|F|Cloves, vanilla and ylang-ylang|Spices and perfume oils make up nearly all exports.
SYC|Seychelles|tuna|S|Tuna and beaches|Canned tuna is the top goods export; tourism is the main earner.
SHN|Saint Helena, Ascension and Tristan da Cunha|dish|T|Mid-Atlantic outposts|Ascension's airfield and tracking stations serve half an ocean.|UK overseas territory.
BVT|Bouvet Island|seal|N|Untouched nature reserve|The most remote island on Earth, home to seals and seabirds.|Dependency of Norway.
ATF|French Southern and Antarctic Lands|fish:5e7285|S|Toothfish and seabirds|Valuable Patagonian toothfish in protected seas.|Territory of France; parts are also claimed by others.
HMD|Heard Island and McDonald Islands|penguin|N|Pristine sub-Antarctic wildlife|Glaciers, an active volcano and huge penguin colonies.|External territory of Australia.
ATA|Antarctica|penguin|N|Ice, science and peace|About 90% of the world's ice, kept for research by treaty.|Territorial claims are frozen by the 1959 Antarctic Treaty.
AUS|Australia|ore:a8432a|M|Iron ore|The Pilbara makes it the largest iron ore exporter.
NZL|New Zealand|milk|F|Dairy farming|Milk products are the largest export.
PNG|Papua New Guinea|lng|E|Natural gas and gold|LNG and gold lead exports, amid some of the richest forests on Earth.
SLB|Solomon Islands|timber|F|Tropical timber|Logs are the largest export.
VUT|Vanuatu|volcano|H|Volcanoes and islands|Mount Yasur and clear waters lead its tourism.
NCL|New Caledonia|ore:7fa58b|M|Nickel|It holds a sizeable share of the world's nickel.|Territory of France.
FJI|Fiji|water|H|Island resorts and bottled water|Tourism leads the economy, and its artesian water is a top export.
TON|Tonga|whale|N|Humpback whales|One of the few places where people can swim beside them.
WSM|Samoa|coconut|F|Coconuts|Coconut oil and cream are long-standing exports.
ASM|American Samoa|tuna|S|Tuna canning|The cannery in Pago Pago is the largest private employer.|Territory of the United States.
WLF|Wallis and Futuna|tuna|S|Fishing zone|Licenses for its wide ocean zone bring in revenue.|Territory of France.
TUV|Tuvalu|web:.tv|I|The .tv web address|Its internet domain and tuna licenses fund the state.
KIR|Kiribati|tuna|S|Tuna waters|Fishing licenses for an enormous ocean zone are the main income.
NRU|Nauru|ore:cbb68a|M|Phosphate|Phosphate once made it very rich; fishing licenses now help fill the gap.
MHL|Marshall Islands|ship|T|Ship registry|One of the world's largest shipping registries flies its flag.
FSM|Micronesia|tuna|S|Tuna waters|Fishing licenses are a main source of national income.
PLW|Palau|reef|N|Marine sanctuary|Most of its waters are a no-fishing reserve famous among divers.
GUM|Guam|base|T|Strategic bases|Air and naval bases in the western Pacific, with tourism second.|Territory of the United States.
MNP|Northern Mariana Islands|beach|H|Saipan's beaches|Tourism is the main private industry.|Commonwealth of the United States.
UMI|U.S. Minor Outlying Islands|bird|N|Wildlife refuges|Midway and its neighbors hold the largest albatross colony.|Scattered territories of the United States.
COK|Cook Islands|beach|H|Lagoon tourism|Rarotonga and Aitutaki draw most of its income.|Self-governing, in free association with New Zealand.
NIU|Niue|whale|N|Whales and clear seas|A raised coral island with a vast marine reserve.|Self-governing, in free association with New Zealand.
TKL|Tokelau|coconut|F|Coconuts and tuna licenses|Three atolls that live from the sea and the coconut palm.|Territory of New Zealand.
PYF|French Polynesia|pearl|S|Black pearls|Tahitian cultured pearls are the top export.|Territory of France.
PCN|Pitcairn Islands|bee|F|Honey|Disease-free bees make its prized honey, inside a huge marine reserve.|UK overseas territory.
NFK|Norfolk Island|pine|F|Norfolk pines|Seeds of its native pine are exported worldwide.|External territory of Australia.
CXR|Christmas Island|crab|N|Red crab migration|Tens of millions of crabs march to the sea each year; phosphate is the export.|External territory of Australia.
CCK|Cocos (Keeling) Islands|coconut|F|Coconut palms and lagoon|Coconuts founded the settlement; the lagoon now draws visitors.|External territory of Australia.
ATC|Ashmore and Cartier Islands|turtle|N|Turtle and seabird reserve|Reefs protected as a marine park.|External territory of Australia.
CSI|Coral Sea Islands|turtle|N|Coral Sea reefs|Nesting turtles and remote reefs in a marine park.|External territory of Australia.
`.trim().split('\n').map(l=>{const [k,n,i,c,a,w,s]=l.split('|');return{k,n,i,c,a,w,s}});
