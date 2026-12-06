// Stock listings for companies in the map, keyed by node id.
// co: listed company; rel: own | parent (owned by) | operator (operated/built by) | part (part-owned by);
// l: [symbol, exchange] in Google Finance codes; st: 'proposed' for an announced listing not yet trading;
// optional note (e.g. 'via Georgia Power', '35%') and src (source for the ownership).
// Ids that are not in NODES are ignored, so entries can be added before a node exists.
const TICKERS = (()=>{
  const T={}, set=(ids,co,rel,l,extra)=>ids.split(' ').forEach(id=>T[id]=Object.assign({co,rel,l},extra||{}));
  // Labs
  set('anthropic','Anthropic','own',[['ANT','NASDAQ']],{src:'https://www.aljazeera.com/economy/2026/11/19/anthropic-starts-trading-in-the-us-after-blockbuster-ipo'});
  set('zhipu','Knowledge Atlas (Zhipu AI)','own',[['2513','HKG']]);
  set('minimax','MiniMax','own',[['0100','HKG']]);
  set('meta mtia prometheus hyperion','Meta Platforms','parent',[['META','NASDAQ']]);
  set('xai colossus1 colossus2 memphis_gas southaven_gas','SpaceX','parent',[['SPCX','NASDAQ']]);
  // Clouds and their sites
  set('aws rainier aws_susq trainium','Amazon','parent',[['AMZN','NASDAQ']]);
  set('deepmind gcp tpu gcp_cb gcp_dalles gcp_mayes','Alphabet','parent',[['GOOGL','NASDAQ']]);
  set('azure fairwater_wi fairwater_atl','Microsoft','parent',[['MSFT','NASDAQ']]);
  set('oracle','Oracle','own',[['ORCL','NYSE']]);
  set('abilene shackelford donaana portwash saline','Oracle','operator',[['ORCL','NYSE']]);
  set('lordstown milam','SoftBank Group','operator',[['9984','TYO']]);
  set('coreweave','CoreWeave','own',[['CRWV','NASDAQ']]);
  set('nebius','Nebius','own',[['NBIS','NASDAQ']]);
  set('stargate_norway','Aker ASA','part',[['AKER','OSL']]);
  set('qwen alicloud thead alibaba_zhangbei alibaba_ulanqab alibaba_hz alibaba_nantong','Alibaba','parent',[['BABA','NYSE'],['9988','HKG']]);
  set('tencentcloud','Tencent','parent',[['0700','HKG']]);
  set('lambda_tx','Hut 8','operator',[['HUT','NASDAQ']]);
  // Chips, memory, fabs, tools, materials
  set('nvidia','Nvidia','own',[['NVDA','NASDAQ']]);
  set('amd','AMD','own',[['AMD','NASDAQ']]);
  set('broadcom','Broadcom','own',[['AVGO','NASDAQ']]);
  set('cerebras','Cerebras','own',[['CBRS','NASDAQ']]);
  set('mediatek','MediaTek','own',[['2454','TPE']]);
  set('alchip','Alchip','own',[['3661','TPE']]);
  set('cambricon','Cambricon','own',[['688256','SHA']]);
  set('skhynix','SK hynix','own',[['000660','KRX']]);
  set('samsung_mem','Samsung Electronics','parent',[['005930','KRX']]);
  set('micron_boise','Micron','own',[['MU','NASDAQ']]);
  set('tsmc_hsinchu','TSMC','own',[['TSM','NYSE'],['2330','TPE']]);
  set('tsmc_tainan tsmc_cowos tsmc_az','TSMC','parent',[['TSM','NYSE'],['2330','TPE']]);
  set('smic','SMIC','own',[['0981','HKG'],['688981','SHA']]);
  set('asml','ASML','own',[['ASML','NASDAQ'],['ASML','AMS']]);
  set('cymer','ASML','parent',[['ASML','NASDAQ'],['ASML','AMS']]);
  set('shinetsu','Shin-Etsu Chemical','parent',[['4063','TYO']]);
  set('sumco','SUMCO','own',[['3436','TYO']]);
  // Power and fuel
  set('susquehanna','Talen Energy','parent',[['TLN','NASDAQ']]);
  set('tmi','Constellation Energy','parent',[['CEG','NASDAQ']]);
  set('duane_arnold','NextEra Energy','parent',[['NEE','NYSE']]);
  set('holtwood','Brookfield Renewable','parent',[['BEP','NYSE']]);
  set('changhua_wind','Ørsted','parent',[['ORSTED','CPH']]);
  set('caterpillar','Caterpillar','own',[['CAT','NYSE']]);
  set('solaris','Solaris Energy Infrastructure','own',[['SEI','NYSE']]);
  set('hyperion_gas','Entergy','operator',[['ETR','NYSE']]);
  set('socrates','Williams','operator',[['WMB','NYSE']]);
  set('kazatomprom','Kazatomprom','own',[['KAP','LON']]);
  set('cameco','Cameco','operator',[['CCJ','NYSE']]);
  return T;
})();

// Owners of plants and sites researched Dec 2026, each with a source: [id, company, rel, listings, note, source]
[
 ["pp_USA0006000","American Electric Power","parent",[["AEP","NASDAQ"]],"via Indiana Michigan Power (licensee)","https://www.nrc.gov/docs/ML2612/ML26120A320.pdf"],
 ["pp_USA0006085","NiSource","parent",[["NI","NYSE"]],"via NIPSCO","https://indianacapitalchronicle.com/2026/09/21/indiana-coal-retirements-delayed-again-as-utilities-seek-to-recover-costs/?channel=brytalocals"],
 ["pp_USA0003149","Talen Energy","own",[["TLN","NASDAQ"]],"converted from coal to gas-only in 2023","https://talenenergy.com/plant/montour-steam-electric-station"],
 ["pp_USA0002876","American Electric Power","part",[["AEP","NASDAQ"]],"43% of owner Ohio Valley Electric Corp","https://ovec.com/FinancialStatements/AnnualReport-2025.pdf"],
 ["pp_USA0003935","American Electric Power","parent",[["AEP","NASDAQ"]],"via Appalachian Power","https://www.gem.wiki/John_Amos_Plant"],
 ["pp_USA0001082","Berkshire Hathaway","parent",[["BRK.B","NYSE"]],"via MidAmerican Energy","https://www.gem.wiki/Walter_Scott_Jr._Energy_Center"],
 ["pp_USA0002952","OGE Energy","parent",[["OGE","NYSE"]],"via OG&E","https://gem.wiki/Muskogee_Generating_Station"],
 ["pp_USA0056068","WEC Energy Group","parent",[["WEC","NYSE"]],"via We Energies","https://www.gem.wiki/Elm_Road_power_station"],
 ["pp_USA0004041","WEC Energy Group","parent",[["WEC","NYSE"]],"via We Energies","https://www.wpr.org/news/we-energies-delays-retirement-oak-creek-coal-units-2027-again"],
 ["pp_USA0000883","NRG Energy","parent",[["NRG","NYSE"]],"retired 2022 (coal)","https://gem.wiki/Waukegan_Generating_Station"],
 ["pp_USA0000710","Southern Company","parent",[["SO","NYSE"]],"via Georgia Power (McDonough-Atkinson)","https://www.georgiapower.com/about/energy/plants.html"],
 ["pp_USA0000703","Southern Company","parent",[["SO","NYSE"]],"via Georgia Power","https://www.georgiapower.com/about/energy/plants.html"],
 ["pp_USA0006257","Southern Company","part",[["SO","NYSE"]],"~31% · Georgia Power operates","https://en.wikipedia.org/wiki/Plant_Scherer"],
 ["pp_USA0056291","NextEra Energy","parent",[["NEE","NYSE"]],"via NextEra Energy Resources","https://www.nexteraenergyresources.com/content/dam/neer/us/en/pdf/portfolio/horsehollow.pdf"],
 ["pp_USA0056483","EDP Renovaveis","parent",[["EDPR","ELI"]],"Lone Star II wind farm","https://edp.com/sites/default/files/document/2026-07/TX%20Texas%20State%20Fact%20Sheet.pdf"],
 ["pp_USA0056395","EDP Renovaveis","parent",[["EDPR","ELI"]],"Lone Star I wind farm","https://edp.com/sites/default/files/document/2026-07/TX%20Texas%20State%20Fact%20Sheet.pdf"],
 ["pp_USA0003490","Vistra","parent",[["VST","NYSE"]],"via Luminant","https://hub.vistracorp.com/wp-content/uploads/2025/11/VST-in-TX.pdf"],
 ["pp_USA0004040","WEC Energy Group","parent",[["WEC","NYSE"]],"via We Energies","https://we-energies.com/company/port-washington-generating-station"],
 ["pp_USA0004046","NextEra Energy","parent",[["NEE","NYSE"]],"via NextEra Energy Resources","https://newsroom.nexteraenergy.com/2025-09-29-NRC-Authorizes-NextEra-Energys-Point-Beach-Nuclear-Plant-to-Operate-for-Another-20-Years"],
 ["pp_USA0001733","DTE Energy","parent",[["DTE","NYSE"]],"via DTE Electric","https://en.wikipedia.org/wiki/Monroe_Power_Plant"],
 ["pp_USA0001729","DTE Energy","own",[["DTE","NYSE"]],"","https://dteenergy.com/us/en/business/about-dte/fermi-2-power-plant.html"],
 ["pp_USA0059764","American Electric Power","parent",[["AEP","NASDAQ"]],"via Indiana Michigan Power (bought Mar 2026)","https://www.sec.gov/Archives/edgar/data/0000004904/000000490426000034/aep-20260331.htm"],
 ["pp_USA0002866","Vistra","parent",[["VST","NYSE"]],"retired 2023","https://www.gem.wiki/Sammis_Plant"],
 ["pp_USA0006040","Vistra","own",[["VST","NYSE"]],"ex-Energy Harbor","https://www.nrc.gov/info-finder/reactors/bv1.html"],
 ["pp_USA0058001","BKV Corp","parent",[["BKV","NYSE"]],"75% via BKV-BPP Power (since Jan 2026)","https://www.nasdaq.com/press-release/bkv-corporation-successfully-closes-acquisition-control-position-bkv-bpp-power-joint"],
 ["pp_USA0006180","Vistra","parent",[["VST","NYSE"]],"Luminant","https://hub.vistracorp.com/documents/state-profiles/VST-in-TX.pdf"],
 ["pp_USA0007953","IDACORP","parent",[["IDA","NYSE"]],"Idaho Power (Danskin)","https://idahopower.com/about-us/energy/energy-sources/natural-gas/"],
 ["pp_USA0057028","IDACORP","parent",[["IDA","NYSE"]],"Idaho Power","https://idahopower.com/about-us/energy/energy-sources/natural-gas/"],
 ["pp_USA0006008","Pinnacle West Capital","part",[["PNW","NYSE"]],"29.1% · APS operator","https://data.starsalliance.com/members/paloverde.php"],
 ["pp_USA0000117","Pinnacle West Capital","parent",[["PNW","NYSE"]],"Arizona Public Service","https://www.gridinfo.com/plant/west-phoenix/117"],
 ["pp_USA0055985","Sempra","parent",[["SRE","NYSE"]],"SDG&E","https://www.energy.ca.gov/powerplant/combined-cycle/palomar-energy-project"],
 ["pp_USA0059002","Clearway Energy","own",[["CWEN","NYSE"]],"","https://clearwayenergygroup.com/projects/conventional-energy"],
 ["pp_USA0055345","Constellation Energy","parent",[["CEG","NASDAQ"]],"via Calpine","https://docs.cpuc.ca.gov/PublishedDocs/Published/G000/M269/K452/269452444.PDF"],
 ["pp_USA0010745","Capital Power","part",[["CPX","TSE"]],"50% · operator","https://www.capitalpower.com/operations/midland/"],
 ["pp_USA0001702","CMS Energy","parent",[["CMS","NYSE"]],"Consumers Energy","https://www.gridinfo.com/plant/dan-e-karn/1702"],
 ["pp_USA0055402","DTE Energy","parent",[["DTE","NYSE"]],"DTE Electric (bought from LS Power 2015)","https://www.gridinfo.com/plant/renaissance-power-plant/55402"],
 ["pp_USA0006038","Duke Energy","own",[["DUK","NYSE"]],"","https://en.wikipedia.org/wiki/McGuire_Nuclear_Station"],
 ["pp_USA0002727","Duke Energy","own",[["DUK","NYSE"]],"coal with gas co-firing","https://en.wikipedia.org/wiki/Marshall_Steam_Station"],
 ["pp_USA0002721","Duke Energy","parent",[["DUK","NYSE"]],"Duke Energy Carolinas (Cliffside)","https://www.gridinfo.com/plant/cliffside/2721"],
 ["pp_USA0002722","Duke Energy","own",[["DUK","NYSE"]],"","https://en.wikipedia.org/wiki/Cowans_Ford_Dam"],
 ["pp_USA0055206","Constellation Energy","parent",[["CEG","NASDAQ"]],"via Calpine (acquired Jan 2026)","https://www.calpine.com/operations/power-operations/plant-locations/CorpusChristi"],
 ["pp_USA0006020","Vistra","own",[["VST","NYSE"]],"ex-Energy Harbor","https://en.wikipedia.org/wiki/Perry_Nuclear_Generating_Station"],
 ["pp_USA0006149","Vistra","own",[["VST","NYSE"]],"ex-Energy Harbor","https://en.wikipedia.org/wiki/Davis%E2%80%93Besse_Nuclear_Power_Station"],
 ["pp_USA0000204","Constellation Energy","own",[["CEG","NASDAQ"]],"","https://en.wikipedia.org/wiki/Clinton_Power_Station"],
 ["pp_USA0002840","American Electric Power","operator",[["AEP","NASDAQ"]],"retired 2020","https://en.wikipedia.org/wiki/Conesville_Power_Plant"],
 ["pp_USA0055350","American Electric Power","own",[["AEP","NASDAQ"]],"","https://en.wikipedia.org/wiki/Dresden_Plant"],
 ["pp_USA0055247","Talen Energy","own",[["TLN","NASDAQ"]],"","https://www.talenenergy.com/plant/darby-generating-station/"],
 ["pp_USA0006072","Entergy","parent",[["ETR","NYSE"]],"System Energy Resources","https://en.wikipedia.org/wiki/Grand_Gulf_Nuclear_Station"],
 ["pp_USA0055467","Entergy","parent",[["ETR","NYSE"]],"Entergy Arkansas / Entergy Louisiana","https://www.gridinfo.com/plant/ouachita/55467"],
 ["pp_USA0055620","Entergy","parent",[["ETR","NYSE"]],"Entergy Louisiana","https://www.gridinfo.com/plant/perryville-power-station/55620"],
 ["pp_USA0055736","Vistra","own",[["VST","NYSE"]],"ex-Dynegy","https://hub.vistracorp.com/wp-content/uploads/2025/04/VST-in-OH.pdf"],
 ["pp_USA0000126","Fortis","parent",[["FTS","NYSE"]],"Tucson Electric Power","https://www.gridinfo.com/plant/h-wilson-sundt-generating-station/126"],
 ["pp_WRI1008747","TAQA","parent",[["TAQA","ADX"]],"60% via Arabian Power Co (Umm Al Nar)","https://gem.wiki/Umm_Al_Nar_West_and_East_Integrated_Water_and_power_plant"],
 ["pp_WRI1008746","TAQA","parent",[["TAQA","ADX"]],"70% via Taweelah Asia Power Co","https://www.gem.wiki/Taweelah_B_Power_and_Desalination_Station"],
 ["pp_WRI1008744","TAQA","parent",[["TAQA","ADX"]],"60% via Gulf Total Tractebel Power","https://www.power-technology.com/marketdata/taweelah-a1-iwpp-united-arab-emirates"],
 ["pp_WRI1070623","Datang International Power Generation","own",[["0991","HKG"],["601991","SHA"]],"Units 1-8 operating","https://www.gem.wiki/Zhangjiakou_power_station"],
 ["pp_WRI1070622","Datang International Power Generation","parent",[["0991","HKG"],["601991","SHA"]],"via Hebei Datang Intl Zhangjiakou Thermal Power","https://gem.wiki/Zhangjiakou_ZTP_power_station"],
 ["pp_WRI1070753","Huadian Power International","part",[["1071","HKG"],["600027","SHA"]],"35%; majority holder China Energy is unlisted","https://gem.wiki/Huai%27an_power_station"],
 ["pp_WRI1070449","GD Power Development","parent",[["600795","SHA"]],"Datong No. 2 plant","https://www.gem.wiki/Datong-2_power_station"],
 ["pp_WRI1075655","Beijing Jingneng Power","parent",[["600578","SHA"]],"via Inner Mongolia Jingning Thermal Power","https://www.gem.wiki/Jining_power_station"],
 ["pp_WRI1029811","Huadian Power International","parent",[["1071","HKG"],["600027","SHA"]],"Hangzhou Huadian Banshan","https://gem.wiki/Hangzhou_Banshan_power_station"],
 ["pp_WRI1061025","China National Nuclear Power","parent",[["601985","SHA"]],"via Nuclear Power Qinshan JV (50%, consolidated)","https://basic.10jqka.com.cn/601985/company.html"],
 ["pp_WRI1070511","Zhejiang Zheneng Electric Power","parent",[["600023","SHA"]],"70% of Phase I, 77% of Phases II-IV (GD Power 11.5%, Shenhua 8.5%)","https://www.gem.wiki/Jiaxing_power_station"],
 ["pp_WRI1070392","Huaneng Power International","parent",[["0902","HKG"],["600011","SHA"]],"Phase II 100%, Phase III 35% (largest holder)","https://gem.wiki/Jiangsu_Nantong_power_station"],
 ["pp_WRI1070281","China Power International Development","parent",[["2380","HKG"]],"Jiangsu Changshu Electric Power Generating Co","https://www.gem.wiki/Changshu-1_power_station"],
 ["pp_WRI1070234","Wintime Energy","parent",[["600157","SHA"]],"Zhangjiagang Shazhou Electric Power","https://gem.wiki/Zhangjiagang_Shazhou_power_station"],
 ["pp_WRI1070041","Beijing Jingneng Power","parent",[["600578","SHA"]],"via Inner Mongolia Daihai Electric Power","https://gem.wiki/Daihai_power_station"],
 ["pp_WRI1000187","KEPCO","parent",[["KEP","NYSE"],["015760","KRX"]],"via Korea South-East Power","https://gem.wiki/Yeongheung_power_station"],
 ["pp_WRI1000208","KEPCO","parent",[["KEP","NYSE"],["015760","KRX"]],"via Korea East-West Power","https://www.gem.wiki/Dangjin_power_station"],
 ["pp_WRI1000195","KEPCO","parent",[["KEP","NYSE"],["015760","KRX"]],"via Korea Midland Power","https://gem.wiki/KOMIPO_Incheon_power_station"],
 ["pp_WRI1000196","KEPCO","parent",[["KEP","NYSE"],["015760","KRX"]],"via Korea Western Power","https://gem.wiki/Taean_power_station"],
 ["pp_WRI1000362","Formosa Plastics Group","part",[["1301","TPE"],["6505","TPE"]],"Mai-Liao Power, formed by Formosa group companies","https://www.gem.wiki/Mailiao_power_station"],
 ["pp_WRI1070165","Shenergy","part",[["600642","SHA"]],"Shenergy holds 40% of Waigaoqiao No.2 and No.3 Power","https://static.cninfo.com.cn/finalpage/2025-04-19/1223141903.PDF"],
 ["pp_WRI1070164","Huaneng Power International","own",[["0902","HKG"],["600011","SHA"]],"Phase I units 1-2 retired 2023","https://gem.wiki/Shidongkou_power_station"],
 ["pp_WRI1002223","Engie","parent",[["ENGI","EPA"]],"Doel 4; EDF Luminus holds 10.2%","https://en.wikipedia.org/wiki/Doel_Nuclear_Power_Station"],
 ["pp_WRI1005979","RWE","own",[["RWE","ETR"]],"older units A–F retired 2012–2024","https://en.wikipedia.org/wiki/Niederaussem_Power_Station"],
 ["pp_WRI1005614","RWE","own",[["RWE","ETR"]],"Neurath BoA 2&3","https://en.wikipedia.org/wiki/Neurath_Power_Station"],
 ["pp_WRI1002221","Engie","parent",[["ENGI","EPA"]],"Coo-Trois-Ponts pumped storage","https://en.wikipedia.org/wiki/Coo-Trois-Ponts_Hydroelectric_Power_Station"],
 ["pp_WRI1005691","Uniper","operator",[["UN01","ETR"]],"operator, ~50% of the JV","https://en.wikipedia.org/wiki/Irsching_Power_Station"],
 ["litong","Jiangsu Lettall Electronic","parent",[["603629","SHA"]],"","https://finance.eastmoney.com/a/202604273720772580.html"],
 ["litong_sh","Jiangsu Lettall Electronic","parent",[["603629","SHA"]],"","https://finance.eastmoney.com/a/202604273720772580.html"],
 ["litong_sz","Jiangsu Lettall Electronic","parent",[["603629","SHA"]],"","https://finance.eastmoney.com/a/202604273720772580.html"],
 ["ports_pike","SoftBank Group","parent",[["9984","TYO"]],"","https://www.ans.org/news/article-8578/firm-developing-portsmouth-site-data-center-posts-7b-loss/"],
 ["colossus2_sv","SpaceX","own",[["SPCX","NASDAQ"]],"","https://www.cbsnews.com/news/spacex-stock-price-ipo-spcx-initial-public-offering/"],
 ["starbase_ai","SpaceX","own",[["SPCX","NASDAQ"]],"","https://govconwire.com/articles/spacex-ai-supercompute-campuses-starbase-cochise-county"],
 ["spacex_cochise","SpaceX","own",[["SPCX","NASDAQ"]],"","https://www.kjzz.org/business/2026-11-27/planned-mega-data-center-in-cochise-county-revealed-as-spacexs-colossus-3"],
 ["spruce_pine","Imerys","part",[["NK","EPA"]],"50%","https://imerys.com/minerals/quartz"],
 ["barakah","Korea Electric Power Corp","part",[["KEP","NYSE"]],"18%","https://world-nuclear-news.org/articles/enec-and-kepco-create-commercial-subsidiary-baraka"],
 ["metropolis","Solstice Advanced Materials","operator",[["SOLS","NASDAQ"]],"","https://wnn.world-nuclear.org/articles/solstice-plans-expansion-of-us-conversion-facility"],
 ["starbase_gas","SpaceX","operator",[["SPCX","NASDAQ"]],"","https://www.powermag.com/spacex-seeks-texas-air-permit-for-fuel-cells-to-power-planned-starbase-supercomputing-center/"],
 ["aivres","IEIT Systems","parent",[["000977","SHE"]],"","https://gpusmith.com/articles/en/kaytus-inspur-aivres-entity-list"]
].forEach(([id,co,rel,l,note,src])=>{ if(!TICKERS[id]) TICKERS[id]={co,rel,l,note,src}; });

// Known owners that are not listed (state, public power, private): id -> {co, note, src}
const OWNERS = {
 "pp_USA0057794":{"co":"Wabash Valley Power Alliance / Hoosier Energy","note":"co-ops","src":"https://www.insideindianabusiness.com/articles/indiana-utility-co-ops-acquire-st-joe-energy-center"},
 "pp_USA0006522":{"co":"LS Power","note":"private","src":"https://www.spglobal.com/market-intelligence/en/news-insights/articles/2021/3/ls-power-becomes-sole-owner-of-420-mw-nj-pumped-storage-facility-63105584"},
 "pp_USA0055269":{"co":"Tennessee Valley Authority","note":"federal (TVA)","src":"https://www.tva.com/Energy/Our-Power-System/Natural-Gas/Southaven-Combined-Cycle-Plant"},
 "pp_USA0007845":{"co":"Tennessee Valley Authority","note":"federal (TVA)","src":"https://www.tva.com/Energy/Our-Power-System/Natural-Gas/Lagoon-Creek-Combined-Cycle-Plant"},
 "pp_USA0008102":{"co":"Energy Capital Partners","note":"private equity (ECP, a Bridgepoint subsidiary)","src":"https://www.news5cleveland.com/news/state/federal-regulators-approve-sale-of-ohio-coal-plant"},
 "pp_USA0002291":{"co":"Omaha Public Power District","note":"public power district","src":"https://www.3newsnow.com/north-omaha/north-omaha-power-station-will-continue-burning-coal-as-board-delays-transition"},
 "pp_USA0006096":{"co":"Omaha Public Power District","note":"public power district","src":"https://www.gem.wiki/Nebraska_City_Station"},
 "pp_USA0008036":{"co":"Nebraska Public Power District","note":"public power district","src":"https://en.wikipedia.org/wiki/Cooper_Nuclear_Station"},
 "pp_USA0003895":{"co":"US Army Corps of Engineers","note":"federal (Army Corps of Engineers)","src":"https://epa.gov/npdes-permits/discharge-permits-federal-hydroelectric-projects-lower-columbia-river"},
 "pp_USA0003082":{"co":"US Army Corps of Engineers","note":"federal (Army Corps of Engineers)","src":"https://epa.gov/npdes-permits/discharge-permits-federal-hydroelectric-projects-lower-columbia-river"},
 "pp_USA0003075":{"co":"US Army Corps of Engineers","note":"federal (Army Corps of Engineers)","src":"https://epa.gov/npdes-permits/discharge-permits-federal-hydroelectric-projects-lower-columbia-river"},
 "pp_USA0000165":{"co":"Grand River Dam Authority","note":"Oklahoma state agency","src":"https://www.gem.wiki/Grand_River_Energy_Center"},
 "pp_USA0007757":{"co":"Associated Electric Cooperative","note":"co-op","src":"https://aeci.org/resources/natural-gas/chouteau"},
 "pp_USA0002982":{"co":"Grand River Dam Authority","note":"Oklahoma state agency","src":"https://en.wikipedia.org/wiki/Salina_Pumped_Storage_Project"},
 "pp_USA0006189":{"co":"Oglethorpe Power","note":"co-op","src":"https://en.wikipedia.org/wiki/Rocky_Mountain_Hydroelectric_Plant"},
 "pp_USA0056823":{"co":"Skyline Renewables","note":"private (Ardian / Transatlantic Power Holdings)","src":"https://ippjournal.com/update/ardians-skyline-renewables-platform-to-acquire-166-mw-wind-farm-in-texas"},
 "pp_USA0003456":{"co":"El Paso Electric","note":"private (owned by JPMorgan-advised Infrastructure Investments Fund since 2020)","src":"https://en.wikipedia.org/wiki/El_Paso_Electric"},
 "pp_USA0002444":{"co":"El Paso Electric","note":"private (owned by JPMorgan-advised Infrastructure Investments Fund since 2020)","src":"https://en.wikipedia.org/wiki/El_Paso_Electric"},
 "pp_USA0058562":{"co":"El Paso Electric","note":"private (owned by JPMorgan-advised Infrastructure Investments Fund since 2020)","src":"https://en.wikipedia.org/wiki/El_Paso_Electric"},
 "pp_USA0060376":{"co":"ArcLight Capital Partners","note":"private","src":"https://prnewswire.com/news-releases/affiliate-of-arclight-to-acquire-lordstown-energy-center-302065400.html"},
 "pp_USA0006179":{"co":"Lower Colorado River Authority","note":"public power","src":"https://www.lcra.org/energy/electric-power/facilities/"},
 "pp_USA0010014":{"co":"Boise-Kuna Irrigation District","note":"irrigation districts","src":"https://www.gem.wiki/Lucky_Peak_hydroelectric_plant"},
 "pp_USA0008068":{"co":"Salt River Project","note":"public power","src":"https://www.srpnet.com/grid-water-management/grid-management/santan-generating-station-reports-plans"},
 "pp_USA0003441":{"co":"CPS Energy","note":"municipal (San Antonio)","src":"https://www.publicpower.org/periodical/article/cps-energy-completes-acquisition-natural-gas-plants"},
 "pp_USA0004939":{"co":"CPS Energy","note":"municipal (San Antonio)","src":"https://www.publicpower.org/periodical/article/cps-energy-completes-acquisition-natural-gas-plants"},
 "pp_USA0000160":{"co":"Arizona Electric Power Cooperative","note":"co-op","src":"https://www.gridinfo.com/plant/apache-station/160"},
 "pp_WRI1003495":{"co":"Statkraft","note":"state-owned","src":"https://snl.no/Skjomen_kraftverk"},
 "pp_WRI1002106":{"co":"Vattenfall","note":"state-owned","src":"https://powerplants.vattenfall.com/ritsem"},
 "pp_WRI1003288":{"co":"Statkraft","note":"state-owned","src":"https://www.statkraft.com/about-statkraft/where-we-operate/norway/kobbelv-hydropower-plant/"},
 "pp_WRI1000474":{"co":"State Grid Xinyuan","note":"state-owned (State Grid)","src":"https://www.gem.wiki/Tianhuangping_hydroelectric_plant"},
 "pp_WRI1070216":{"co":"State Power Investment Corp","note":"state-owned (SPIC)","src":"https://gem.wiki/Qianxi_power_station"},
 "pp_WRI1070218":{"co":"China Huadian Corp","note":"state-owned","src":"https://gem.wiki/Tangzhai_power_station"},
 "pp_WRI1070474":{"co":"China Energy Investment Corp","note":"state-owned","src":"https://www.gem.wiki/Guodian_Zhijin_power_station"},
 "pp_WRI1000485":{"co":"Guizhou Wujiang Hydropower Development","note":"state-owned","src":"https://www.opensanctions.org/entities/gem-own-e100000123647"},
 "pp_WRI1000558":{"co":"Inner Mongolia Power","note":"state-owned","src":"https://www.gem.wiki/Hohhot_hydroelectric_plant"},
 "pp_WRI1029854":{"co":"K-water","note":"state-owned","src":"https://en.wikipedia.org/wiki/Chungju_Dam"},
 "pp_WRI1000370":{"co":"Taipower","note":"state-owned","src":"https://en.wikipedia.org/wiki/Tatan_Power_Plant"},
 "pp_WRI1000364":{"co":"Taipower","note":"state-owned","src":"https://www.gem.wiki/Taichung_power_station"},
 "pp_WRI1000374":{"co":"Taipower","note":"state-owned","src":"https://en.wikipedia.org/wiki/Tunghsiao_Power_Plant"},
 "pp_WRI1000384":{"co":"Taipower","note":"state-owned","src":"https://en.wikipedia.org/wiki/Mingtan_Pumped_Storage_Hydro_Power_Plant"},
 "pp_WRI1000366":{"co":"Taipower","note":"state-owned","src":"https://en.wikipedia.org/wiki/Hsinta_Power_Plant"},
 "pp_WRI1000367":{"co":"Taipower","note":"state-owned","src":"https://en.wikipedia.org/wiki/Hsinta_Power_Plant"},
 "pp_WRI1002125":{"co":"Vattenfall","note":"state-owned","src":"https://powerplants.vattenfall.com/alvkarleby"},
 "deepseek":{"co":"","note":"private; founder Liang Wenfeng owns ~84%","src":""},
 "huaweicloud":{"co":"","note":"Huawei is private, employee-owned","src":""},
 "huawei_guian":{"co":"","note":"Huawei is private, employee-owned","src":""},
 "huawei_ulanqab":{"co":"","note":"Huawei is private, employee-owned","src":""},
 "huawei_ascend":{"co":"","note":"Huawei is private, employee-owned","src":""},
 "thailand_dc":{"co":"","note":"operator not named","src":""},
 "aolani":{"co":"","note":"private","src":""},
 "aolani_my":{"co":"","note":"private (Aolani)","src":""},
 "megaspeed":{"co":"","note":"private (Swiftdata, Singapore)","src":""},
 "speedmatrix":{"co":"","note":"private (Megaspeed subsidiary)","src":""},
 "indonesia_dc":{"co":"","note":"operator not named","src":""},
 "novagate":{"co":"","note":"private","src":""},
 "trumpf":{"co":"","note":"private, family-owned","src":""},
 "monarch_gas":{"co":"","note":"private (AIPCorp, being bought by Nscale)","src":""},
 "nordkraft":{"co":"","note":"municipal and regional utilities","src":""},
 "zhangbei_re":{"co":"","note":"state-owned operators","src":""},
 "cnnc_fuel":{"co":"","note":"state-owned (CNNC)","src":""},
 "cnnc_enrich":{"co":"","note":"state-owned (CNNC)","src":""},
 "cnnc_conv":{"co":"","note":"state-owned (CNNC)","src":""},
 "husab":{"co":"","note":"state-owned (CGN); 10% Namibia’s Epangelo","src":""},
 "surge":{"co":"","note":"private, founder-owned","src":""},
 "handshake":{"co":"","note":"private, VC-backed","src":""},
 "turing":{"co":"","note":"private, VC-backed","src":""},
 "sama":{"co":"","note":"private","src":""},
 "commoncrawl":{"co":"","note":"nonprofit","src":""},
 "onepwr":{"co":"","note":"private equipment supplier","src":""}
};

// Indirect exposure for companies with no listing of their own: listed investors with a disclosed stake,
// or a listed operator. id -> [{co, rel: investor|parent|part|operator, l, why, src}]
const EXPOSURE = {
 "openai":[{"co":"Microsoft","rel":"investor","l":[["MSFT","NASDAQ"]],"why":"Holds ~27% as-converted (Oct 2025 recapitalization)","src":"https://blogs.microsoft.com/blog/2025/10/28/the-next-chapter-of-the-microsoft-openai-partnership/"},{"co":"SoftBank Group","rel":"investor","l":[["9984","TYO"]],"why":"Ownership ~13% after third follow-on tranche (Oct 2026)","src":"https://group.softbank/en/news/press/20261001"}],
 "moonshot":[{"co":"Alibaba","rel":"investor","l":[["BABA","NYSE"],["9988","HKG"]],"why":"Held ~36% per its FY2024 annual report (~$800M invested)","src":"https://www.scmp.com/tech/big-tech/article/3264017/alibaba-emerges-major-backer-high-flying-chinese-start-moonshot-ai-36-stake"},{"co":"Tencent","rel":"investor","l":[["0700","HKG"]],"why":"Joined Moonshot's $300M+ round (Aug 2024)","src":"https://technode.com/2024/08/06/tencent-joins-moonshot-ai-300-million-funding-round-report-says/"}],
 "bytedance":[{"co":"SoftBank Group","rel":"investor","l":[["9984","TYO"]],"why":"Vision Fund investee; ByteDance gains lifted SoftBank FY results (May 2025)","src":"https://www.bloomberg.com/news/articles/2025-05-13/softbank-profit-jumps-helped-by-boost-from-ai-resilience"}],
 "nscale":[{"co":"Aker ASA","rel":"investor","l":[["AKER","OSL"]],"why":"Holds >5% per Nscale's Sept 2026 IPO filing (9.3% fully diluted after Series B); led…","src":"https://www.itiger.com/news/1199501459"},{"co":"Nvidia","rel":"investor","l":[["NVDA","NASDAQ"]],"why":"Holds >5% (non-voting, via Series B warrants) per Nscale's IPO filing","src":"https://www.itiger.com/news/1199501459"},{"co":"Nokia","rel":"investor","l":[["NOK","NYSE"]],"why":"Investor in Nscale's $1.1B Series B (Sept 2025)","src":"https://www.computerweekly.com/news/366631959/AI-infrastucture-provider-Nscale-secures-11bn-in-series-B-funding"}],
 "nscale_wv":[{"co":"Aker ASA","rel":"investor","l":[["AKER","OSL"]],"why":"Via Nscale (site owner/developer) · Holds >5% per Nscale's Sept 2026 IPO filing (9.3%…","src":"https://www.itiger.com/news/1199501459"},{"co":"Nvidia","rel":"investor","l":[["NVDA","NASDAQ"]],"why":"Via Nscale (site owner/developer) · Holds >5% (non-voting, via Series B warrants) per…","src":"https://www.itiger.com/news/1199501459"}],
 "fluidstack":[{"co":"Anthropic","rel":"investor","l":[["ANT","NASDAQ"]],"why":"Anthropic funds the $50B build with Fluidstack","src":"https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure"}],
 "stargate_uae":[{"co":"Oracle","rel":"operator","l":[["ORCL","NYSE"]],"why":"Cluster 'operated by OpenAI and Oracle', built by G42","src":"https://www.businesswire.com/news/home/20250522084566/en"},{"co":"Microsoft","rel":"investor","l":[["MSFT","NASDAQ"]],"why":"Minority stake in builder G42 ($1.5B, Apr 2024); also ~27% of operator OpenAI","src":"https://www.cnbc.com/2024/04/16/microsoft-to-invest-1point5-billion-in-emirati-ai-firm-g42-takes-minority-stake.html"}],
 "bytedance_johor":[{"co":"SoftBank Group","rel":"investor","l":[["9984","TYO"]],"why":"Via ByteDance (Vision Fund investee); ByteDance anchor tenant at the site","src":"https://www.bloomberg.com/news/articles/2025-05-13/softbank-profit-jumps-helped-by-boost-from-ai-resilience"}],
 "lambda":[{"co":"Nvidia","rel":"investor","l":[["NVDA","NASDAQ"]],"why":"New investor in $480M Series D (Feb 2025)","src":"https://www.businesswire.com/news/home/20250219042887/en/Lambda-Raises-$480M-to-Expand-AI-Cloud-Platform"},{"co":"Super Micro Computer","rel":"investor","l":[["SMCI","NASDAQ"]],"why":"Strategic investor in Series D (Feb 2025)","src":"https://www.businesswire.com/news/home/20250219042887/en/Lambda-Raises-$480M-to-Expand-AI-Cloud-Platform"},{"co":"Pegatron","rel":"investor","l":[["4938","TPE"]],"why":"Strategic investor in Series D (Feb 2025)","src":"https://www.businesswire.com/news/home/20250219042887/en/Lambda-Raises-$480M-to-Expand-AI-Cloud-Platform"}],
 "tensorwave":[{"co":"AMD","rel":"investor","l":[["AMD","NASDAQ"]],"why":"AMD Ventures co-led $100M Series A (May 2025), also earlier SAFE","src":"https://www.businesswire.com/news/home/20250514340458/en/TensorWave-Secures-100-Million-Series-A-Funding-Co-Led-by-Magnetar-and-AMD-Ventures"}],
 "mistral":[{"co":"ASML","rel":"investor","l":[["ASML","NASDAQ"],["ASML","AMS"]],"why":"Holds ~11% fully diluted after leading €1.3B Series C (Sept 2025)","src":"https://investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership"},{"co":"Nvidia","rel":"investor","l":[["NVDA","NASDAQ"]],"why":"Existing investor, took part in Sept 2025 Series C","src":"https://mistral.ai/fr/news/mistral-ai-raises-1-7-b-to-accelerate-technological-progress-with-ai"}],
 "mistral_bruyeres":[{"co":"ASML","rel":"investor","l":[["ASML","NASDAQ"],["ASML","AMS"]],"why":"Via Mistral (site's compute owner) · Holds ~11% fully diluted after leading €1.3B…","src":"https://investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership"},{"co":"Nvidia","rel":"investor","l":[["NVDA","NASDAQ"]],"why":"Via Mistral (site's compute owner) · Existing investor, took part in Sept 2025 Series C","src":"https://mistral.ai/fr/news/mistral-ai-raises-1-7-b-to-accelerate-technological-progress-with-ai"}],
 "mistral_borlange":[{"co":"ASML","rel":"investor","l":[["ASML","NASDAQ"],["ASML","AMS"]],"why":"Via Mistral (tenant/partner) · Holds ~11% fully diluted after leading €1.3B Series C…","src":"https://investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership"}],
 "zeiss":[{"co":"ASML","rel":"investor","l":[["ASML","NASDAQ"]],"why":"ASML bought 24.9% minority stake in Carl Zeiss SMT for EUR 1bn (2016-17)","src":"https://www.photonics.com/a61318/ASML_GainsMinority_Stake_in_Zeiss_for_EUV"}],
 "hemlock":[{"co":"Corning","rel":"parent","l":[["GLW","NYSE"]],"why":"Corning majority owner of Hemlock Semiconductor","src":"https://en.wikipedia.org/wiki/Hemlock_Semiconductor"},{"co":"Shin-Etsu Chemical","rel":"investor","l":[["4063","TYO"]],"why":"Shin-Etsu minority shareholder","src":"https://en.wikipedia.org/wiki/Hemlock_Semiconductor"}],
 "kairos":[{"co":"Samsung C&T","rel":"investor","l":[["028260","KRX"]],"why":"Up to $100M incl. $70M equity investment in Kairos (Sep 2026)","src":"https://techcrunch.com/2026/09/21/kairos-power-gets-up-to-100m-from-samsung-group-to-build-nuclear-reactor-for-google/"}],
 "westinghouse":[{"co":"Brookfield","rel":"parent","l":[["BEP","NYSE"],["BAM","NYSE"]],"why":"51% via Brookfield Renewable and its partners","src":"https://www.businesswire.com/news/home/20231107206326/en/Westinghouse-Acquisition-by-Brookfield-and-Cameco-Complete"},{"co":"Cameco","rel":"part","l":[["CCJ","NYSE"]],"why":"Cameco owns 49% of Westinghouse","src":"https://www.businesswire.com/news/home/20231107206326/en/Westinghouse-Acquisition-by-Brookfield-and-Cameco-Complete"}],
 "urenco":[{"co":"E.ON","rel":"investor","l":[["EOAN","ETR"]],"why":"E.ON holds 1/6 of Urenco via Uranit/PreussenElektra","src":"https://en.wikipedia.org/wiki/Urenco_Group"},{"co":"RWE","rel":"investor","l":[["RWE","ETR"]],"why":"RWE holds 1/6 of Urenco via Uranit","src":"https://en.wikipedia.org/wiki/Urenco_Group"}],
 "scale":[{"co":"Meta Platforms","rel":"investor","l":[["META","NASDAQ"]],"why":"Meta paid ~$14.3B for 49% non-voting stake (Jun 2025)","src":"https://techcrunch.com/2025/06/13/scale-ai-confirms-significant-investment-from-meta-says-ceo-alexandr-wang-is-leaving/"}],
 "remotasks":[{"co":"Meta Platforms","rel":"investor","l":[["META","NASDAQ"]],"why":"Remotasks/Outlier are Scale AI's own platforms; Meta holds 49% of Scale","src":"https://scale.com/blog/remotasks-overview"}],
 "mercor":[{"co":"Nvidia","rel":"investor","l":[["NVDA","NASDAQ"]],"why":"Participated in Mercor's $750M Series D (Nov 2026)","src":"https://theaiinsider.tech/2026/11/11/mercor-hits-20b-valuation-after-750m-series-d-to-train-and-test-ai-agents/"},{"co":"Apollo Global Management","rel":"investor","l":[["APO","NYSE"]],"why":"Apollo-affiliated funds in Series D","src":"https://theaiinsider.tech/2026/11/11/mercor-hits-20b-valuation-after-750m-series-d-to-train-and-test-ai-agents/"}]
};

// Sector funds shown when a plant or fuel site has no listed owner. They hold the sector, not the site.
const FUNDS = {
  NLR:{n:'VanEck Uranium and Nuclear ETF',x:'NYSEARCA',what:'listed nuclear utilities and fuel-cycle companies'},
  URA:{n:'Global X Uranium ETF',x:'NYSEARCA',what:'listed uranium miners and fuel suppliers'},
  ICLN:{n:'iShares Global Clean Energy ETF',x:'NASDAQ',what:'listed renewable and hydro generators'},
  XLU:{n:'Utilities Select Sector SPDR Fund',x:'NYSEARCA',what:'large US-listed utilities'},
  JXI:{n:'iShares Global Utilities ETF',x:'NYSEARCA',what:'large listed utilities worldwide'}
};
const FUND_FOR = {kairos:'NLR',nordkraft:'ICLN',zhangbei_re:'ICLN',monarch_gas:'XLU',cnnc_fuel:'NLR',cnnc_enrich:'NLR',cnnc_conv:'NLR',husab:'URA',urenco:'NLR'};
function fundFor(n){
  if(FUND_FOR[n.id]) return FUND_FOR[n.id];
  if(n.k!=='power'||!/^pp_/.test(n.id)) return null;
  const fuel=String(n.p).split(' · ')[0], us=/^pp_USA/.test(n.id);
  return fuel==='Nuclear'?'NLR':/Hydro|Wind|Solar|Geothermal/.test(fuel)?'ICLN':us?'XLU':'JXI';
}
