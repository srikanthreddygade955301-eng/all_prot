const categories = [
["On-Chip / SoC Interconnect","15 Protocols","▣","asic"],["Memory Protocols","16 Protocols","▤","memory"],
["Serial Communication","8 Protocols","⇄","serial"],["High-Speed Serial","10 Protocols","◉","highspeed"],
["Networking / Ethernet","17 Protocols","⌘","network"],["Wireless Protocols","12 Protocols","⌁","wireless"],
["Automotive Protocols","9 Protocols","▰","automotive"],["Industrial Protocols","11 Protocols","▥","industrial"],
["Display / Multimedia","10 Protocols","▣","display"],["Camera / Sensor Interfaces","9 Protocols","◉","camera"],
["Audio Protocols","7 Protocols","♪","audio"],["Debug / Trace Protocols","9 Protocols","⚙","debug"],
["Storage Protocols","11 Protocols","▤","storage"],["Security / Trusted Interfaces","8 Protocols","◇","security"],
["Chiplet / Die-to-Die","7 Protocols","▣","chiplet"],["Clock / Reset / Power Mgmt","7 Protocols","◴","power"],
["FPGA-Specific Interfaces","10 Protocols","▦","fpga"]
];

const protocols = [
["AXI4","On-Chip / SoC Interconnect","Expert","Very High"],["AXI4-Lite","On-Chip / SoC Interconnect","Intermediate","Very High"],["AXI4-Stream","On-Chip / SoC Interconnect","Advanced","Very High"],["AXI5","On-Chip / SoC Interconnect","Expert","High"],["ACE","On-Chip / SoC Interconnect","Expert","High"],["ACE-Lite","On-Chip / SoC Interconnect","Expert","High"],["CHI","On-Chip / SoC Interconnect","Expert","Very High"],["AHB","On-Chip / SoC Interconnect","Intermediate","High"],["APB","On-Chip / SoC Interconnect","Beginner","Very High"],["ATB","On-Chip / SoC Interconnect","Advanced","Medium"],["TileLink","On-Chip / SoC Interconnect","Advanced","High"],["Wishbone","On-Chip / SoC Interconnect","Intermediate","Medium"],["Avalon","On-Chip / SoC Interconnect","Intermediate","Medium"],["OCP","On-Chip / SoC Interconnect","Advanced","Medium"],["NoC","On-Chip / SoC Interconnect","Expert","High"],
["DDR3","Memory Protocols","Advanced","High"],["DDR4","Memory Protocols","Advanced","Very High"],["DDR5","Memory Protocols","Expert","Very High"],["LPDDR3","Memory Protocols","Advanced","High"],["LPDDR4 / LPDDR4X","Memory Protocols","Advanced","High"],["LPDDR5 / LPDDR5X","Memory Protocols","Expert","Very High"],["HBM / HBM2 / HBM2E","Memory Protocols","Expert","Very High"],["HBM3 / HBM3E","Memory Protocols","Expert","Very High"],["GDDR5","Memory Protocols","Advanced","High"],["GDDR6","Memory Protocols","Advanced","High"],["SRAM Interface","Memory Protocols","Beginner","Medium"],["NAND Flash","Memory Protocols","Intermediate","Medium"],["NOR Flash","Memory Protocols","Intermediate","Medium"],["eMMC","Memory Protocols","Intermediate","Medium"],["UFS","Memory Protocols","Advanced","High"],["SD / SDIO","Memory Protocols","Intermediate","Medium"],
["UART","Serial Communication","Beginner","High"],["USART","Serial Communication","Beginner","Medium"],["SPI","Serial Communication","Beginner","High"],["QSPI","Serial Communication","Intermediate","High"],["I²C","Serial Communication","Beginner","High"],["I3C","Serial Communication","Intermediate","High"],["Microwire","Serial Communication","Beginner","Low"],["1-Wire","Serial Communication","Beginner","Low"],
["PCIe","High-Speed Serial","Expert","Very High"],["USB 2.0","High-Speed Serial","Intermediate","High"],["USB 3.x","High-Speed Serial","Advanced","Very High"],["USB4","High-Speed Serial","Expert","Very High"],["Thunderbolt","High-Speed Serial","Expert","High"],["SATA","High-Speed Serial","Advanced","High"],["SAS","High-Speed Serial","Advanced","High"],["NVMe","High-Speed Serial","Expert","Very High"],["RapidIO","High-Speed Serial","Advanced","Medium"],["CXL","High-Speed Serial","Expert","Very High"],
["Ethernet","Networking / Ethernet","Intermediate","High"],["10/100 Ethernet","Networking / Ethernet","Intermediate","High"],["Gigabit Ethernet","Networking / Ethernet","Advanced","High"],["10GbE","Networking / Ethernet","Advanced","Very High"],["25GbE","Networking / Ethernet","Advanced","High"],["40GbE","Networking / Ethernet","Advanced","High"],["100GbE","Networking / Ethernet","Expert","Very High"],["200GbE","Networking / Ethernet","Expert","Very High"],["400GbE","Networking / Ethernet","Expert","Very High"],["800GbE","Networking / Ethernet","Expert","Very High"],["MII","Networking / Ethernet","Intermediate","Medium"],["RMII","Networking / Ethernet","Intermediate","Medium"],["GMII","Networking / Ethernet","Intermediate","Medium"],["RGMII","Networking / Ethernet","Intermediate","Medium"],["SGMII","Networking / Ethernet","Advanced","High"],["XGMII","Networking / Ethernet","Advanced","High"],["XAUI","Networking / Ethernet","Advanced","High"],
["Bluetooth / BLE","Wireless Protocols","Intermediate","Medium"],["Wi-Fi","Wireless Protocols","Advanced","High"],["Zigbee","Wireless Protocols","Intermediate","Medium"],["Thread","Wireless Protocols","Intermediate","Medium"],["Z-Wave","Wireless Protocols","Intermediate","Low"],["NFC","Wireless Protocols","Intermediate","Medium"],["UWB","Wireless Protocols","Advanced","High"],["LoRa / LoRaWAN","Wireless Protocols","Intermediate","Medium"],["5G NR","Wireless Protocols","Expert","High"],["LTE","Wireless Protocols","Expert","High"],["NB-IoT","Wireless Protocols","Advanced","Medium"],["GNSS","Wireless Protocols","Advanced","Medium"],
["CAN","Automotive Protocols","Intermediate","High"],["CAN FD","Automotive Protocols","Advanced","High"],["LIN","Automotive Protocols","Beginner","Medium"],["FlexRay","Automotive Protocols","Advanced","High"],["Automotive Ethernet","Automotive Protocols","Advanced","High"],["SOME/IP","Automotive Protocols","Advanced","High"],["DoIP","Automotive Protocols","Advanced","Medium"],["SENT","Automotive Protocols","Intermediate","Medium"],["PSI5","Automotive Protocols","Intermediate","Medium"],
["Modbus","Industrial Protocols","Beginner","Medium"],["PROFIBUS","Industrial Protocols","Intermediate","Medium"],["PROFINET","Industrial Protocols","Advanced","High"],["EtherCAT","Industrial Protocols","Advanced","High"],["EtherNet/IP","Industrial Protocols","Advanced","High"],["OPC UA","Industrial Protocols","Advanced","Medium"],["HART","Industrial Protocols","Intermediate","Medium"],["Fieldbus","Industrial Protocols","Intermediate","Medium"],["RS-232","Industrial Protocols","Beginner","Medium"],["RS-422","Industrial Protocols","Beginner","Medium"],["RS-485","Industrial Protocols","Beginner","Medium"],
["HDMI","Display / Multimedia","Advanced","High"],["DisplayPort","Display / Multimedia","Advanced","High"],["MIPI DSI","Display / Multimedia","Advanced","High"],["MIPI CSI-2","Display / Multimedia","Advanced","Very High"],["MIPI C-PHY","Display / Multimedia","Expert","High"],["MIPI D-PHY","Display / Multimedia","Advanced","High"],["LVDS","Display / Multimedia","Intermediate","Medium"],["eDP","Display / Multimedia","Advanced","High"],["VGA","Display / Multimedia","Beginner","Low"],["SDI","Display / Multimedia","Advanced","Medium"],
["MIPI CSI-3","Camera / Sensor Interfaces","Advanced","High"],["Parallel Camera Interface","Camera / Sensor Interfaces","Intermediate","Medium"],["SLVS-EC","Camera / Sensor Interfaces","Expert","High"],["I²C","Camera / Sensor Interfaces","Beginner","High"],["SPI","Camera / Sensor Interfaces","Beginner","High"],["I3C","Camera / Sensor Interfaces","Intermediate","High"],
["I²S","Audio Protocols","Beginner","Medium"],["TDM","Audio Protocols","Intermediate","Medium"],["PDM","Audio Protocols","Intermediate","Medium"],["PCM","Audio Protocols","Beginner","Medium"],["AC'97","Audio Protocols","Intermediate","Low"],["SoundWire","Audio Protocols","Advanced","High"],["SLIMbus","Audio Protocols","Advanced","High"],
["JTAG","Debug / Trace Protocols","Intermediate","High"],["IEEE 1149.1","Debug / Trace Protocols","Intermediate","High"],["SWD","Debug / Trace Protocols","Intermediate","High"],["SWO","Debug / Trace Protocols","Intermediate","Medium"],["ARM CoreSight","Debug / Trace Protocols","Advanced","High"],["ETM","Debug / Trace Protocols","Advanced","High"],["STM","Debug / Trace Protocols","Advanced","Medium"],["Nexus","Debug / Trace Protocols","Advanced","Medium"],["RISC-V Debug Specification","Debug / Trace Protocols","Advanced","High"],
["SATA","Storage Protocols","Advanced","High"],["SAS","Storage Protocols","Advanced","High"],["NVMe","Storage Protocols","Expert","Very High"],["AHCI","Storage Protocols","Advanced","High"],["eMMC","Storage Protocols","Intermediate","Medium"],["UFS","Storage Protocols","Advanced","High"],["SD","Storage Protocols","Intermediate","Medium"],["SDIO","Storage Protocols","Intermediate","Medium"],["NAND Flash","Storage Protocols","Intermediate","Medium"],["ONFI","Storage Protocols","Advanced","High"],["Toggle NAND","Storage Protocols","Advanced","High"],
["TPM Interface","Security / Trusted Interfaces","Advanced","High"],["SPI TPM","Security / Trusted Interfaces","Intermediate","High"],["I²C TPM","Security / Trusted Interfaces","Intermediate","High"],["TCG Protocols","Security / Trusted Interfaces","Advanced","High"],["Secure Boot Interfaces","Security / Trusted Interfaces","Advanced","High"],["Arm TrustZone Interfaces","Security / Trusted Interfaces","Expert","High"],["RISC-V PMP","Security / Trusted Interfaces","Advanced","High"],["CXL Security","Security / Trusted Interfaces","Expert","High"],
["UCIe","Chiplet / Die-to-Die","Expert","Very High"],["BoW","Chiplet / Die-to-Die","Expert","High"],["AIB","Chiplet / Die-to-Die","Expert","High"],["Die-to-Die PHY","Chiplet / Die-to-Die","Expert","High"],["CXL","Chiplet / Die-to-Die","Expert","Very High"],["CCIX","Chiplet / Die-to-Die","Expert","High"],["OpenHBI","Chiplet / Die-to-Die","Expert","High"],
["APB Power Control","Clock / Reset / Power Mgmt","Intermediate","High"],["PSMI","Clock / Reset / Power Mgmt","Advanced","High"],["PMBus","Clock / Reset / Power Mgmt","Intermediate","High"],["I²C PMIC Control","Clock / Reset / Power Mgmt","Intermediate","High"],["Clock Control Interface","Clock / Reset / Power Mgmt","Advanced","High"],["Reset Control Interface","Clock / Reset / Power Mgmt","Intermediate","High"],["UPF Power Intent","Clock / Reset / Power Mgmt","Advanced","Very High"],
["AXI DMA","FPGA-Specific Interfaces","Intermediate","High"],["AXI GPIO","FPGA-Specific Interfaces","Beginner","Medium"],["AXI UART","FPGA-Specific Interfaces","Beginner","High"],["AXI Ethernet","FPGA-Specific Interfaces","Advanced","High"],["Avalon-MM","FPGA-Specific Interfaces","Intermediate","Medium"],["Avalon-ST","FPGA-Specific Interfaces","Intermediate","Medium"],["Wishbone","FPGA-Specific Interfaces","Intermediate","Medium"]
];

const priority = [["AXI4 / AXI4-Lite / AXI-Stream","Very High"],["APB","Very High"],["AHB","High"],["PCIe","Very High"],["DDR","Very High"],["I²C / I3C","High"],["SPI / QSPI","High"],["UART","High"],["Ethernet","Very High"],["JTAG","High"],["MIPI","High"],["CAN / CAN-FD","High"],["UCIe","Very High"],["CXL","Very High"],["TileLink","High"],["CHI / ACE","High"]];

const path = [["APB","beginner"],["UART","beginner"],["SPI","beginner"],["I²C","beginner"],["AXI-Lite","intermediate"],["AXI4","advanced"],["AXI-Stream","advanced"],["AHB","intermediate"],["PCIe","advanced"],["DDR","advanced"],["Ethernet","advanced"],["USB","advanced"],["JTAG","intermediate"],["CXL/UCIe","expert"]];

const filters = ["All","ASIC/SoC","Memory","Serial","High-Speed","Networking","Wireless","Automotive","Display","More"];
const categoryMap = {"ASIC/SoC":"On-Chip / SoC Interconnect","Memory":"Memory Protocols","Serial":"Serial Communication","High-Speed":"High-Speed Serial","Networking":"Networking / Ethernet","Wireless":"Wireless Protocols","Automotive":"Automotive Protocols","Display":"Display / Multimedia"};

const $ = id => document.getElementById(id);
let activeFilter = "All", query = "";

function renderFilters(){
  $("filters").innerHTML = filters.map(f=>`<button class="filter ${f===activeFilter?"active":""}" data-filter="${f}">${f}</button>`).join("");
  document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{activeFilter=b.dataset.filter;renderFilters();renderTable();});
}
function renderCategories(){
  $("categoryGrid").innerHTML=categories.map((c,i)=>`<article class="category-card" data-category="${c[0]}"><div class="cat-icon">${c[2]}</div><div><h3>${c[0]}</h3><p>${c[1]}</p></div></article>`).join("");
  document.querySelectorAll(".category-card").forEach(c=>c.onclick=()=>{activeFilter="All";query="";$("protocolSearch").value="";renderFilters();renderTable(c.dataset.category)});
}
function renderPriority(){
  $("priorityList").innerHTML=priority.map((p,i)=>`<div class="priority-pill"><b>${i+1}</b> ${p[0]} · <small>${p[1]}</small></div>`).join("");
  $("priorityCardItems").innerHTML=priority.slice(0,10).map((p,i)=>`<div class="priority-item"><span class="num">${i+1}</span><span>${p[0]}</span><span class="badge ${p[1]==="High"?"high":""}">${p[1]}</span></div>`).join("");
}
function renderPath(){
  $("learningPath").innerHTML=path.map((p,i)=>`${i?'<span class="path-arrow">→</span>':''}<div class="path-node"><i class="${p[1]}">${i+1}</i><small>${p[0]}</small></div>`).join("");
}
function renderTable(categoryOverride){
  let cat=categoryOverride || (categoryMap[activeFilter]||null);
  let rows=protocols.filter(p=>(!cat||p[1]===cat)&&(!query||p[0].toLowerCase().includes(query.toLowerCase())||p[1].toLowerCase().includes(query.toLowerCase())));
  $("resultCount").textContent=`${rows.length} protocols`;
  $("protocolTable").innerHTML=rows.map(p=>`<tr><td><b>${p[0]}</b></td><td>${p[1]}</td><td><span class="badge ${p[2]==="Beginner"?"high":""}">${p[2]}</span></td><td>${p[3]}</td><td><button class="open-protocol" data-protocol="${p[0]}">Learn →</button></td></tr>`).join("");
  document.querySelectorAll(".open-protocol").forEach(b=>b.onclick=()=>openDetail(b.dataset.protocol));
}
function openDetail(name){
  const p=protocols.find(x=>x[0]===name)||[name,"Protocol","Advanced","High"];
  $("protocolDetail").hidden=false;
  $("protocolDetail").innerHTML=`<span class="eyebrow">${p[1]}</span><h2>${p[0]} Protocol <span class="badge">${p[2]}</span></h2>
  <p>Study the ${p[0]} architecture from signals and transactions to timing, RTL implementation and verification.</p>
  <div class="detail-tabs">${["Overview","Signals","Transactions","Timing","RTL Example","Assertions","Coverage","UVM","Interview Questions","Resources"].map(x=>`<button>${x}</button>`).join("")}</div>
  <div class="detail-body"><div><h3>Verification workflow</h3><ol><li>Understand architecture and interface signals.</li><li>Build transaction-level stimulus and corner cases.</li><li>Write protocol compliance assertions.</li><li>Measure functional and code coverage.</li><li>Integrate UVM agent, monitor and scoreboard.</li></ol><h3>Example SystemVerilog</h3><pre class="code">property valid_stable_until_ready;
  @(posedge clk) valid && !ready |=> valid;
endproperty

assert property(valid_stable_until_ready);</pre></div>
  <div class="arch"><h3>Architecture</h3><p>Master / Controller</p><p>↓</p><p><b>${p[0]}</b> Interface</p><p>↓</p><p>Slave / Peripheral</p><hr><b>Interview focus</b><p>Signals · Timing · Transactions · Corner cases · SVA · UVM</p></div></div>
  <button class="outline-btn" style="background:#0b1a36" onclick="$('protocolDetail').hidden=true">Close</button>`;
  $("protocolDetail").scrollIntoView({behavior:"smooth",block:"start"});
}
$("protocolSearch").addEventListener("input",e=>{query=e.target.value;renderTable()});
$("clearSearch").onclick=()=>{$("protocolSearch").value="";query="";renderTable()};
$("focusSearch").onclick=()=>{$("protocolSearch").focus();$("protocolSearch").scrollIntoView({behavior:"smooth",block:"center"})};
$("viewAll").onclick=()=>{$("all-protocols").scrollIntoView({behavior:"smooth"})};
$("priorityBtn").onclick=()=>$("priorityCardBtn").click();
$("priorityCardBtn").onclick=()=>{$("priority-section")?.scrollIntoView({behavior:"smooth"})};
$("themeToggle").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("theme",document.body.classList.contains("dark")?"dark":"light")};
if(localStorage.getItem("theme")==="dark")document.body.classList.add("dark");
$("loginBtn").onclick=()=>alert("Login / Sign Up can be connected to your backend later.");
$("language").onchange=e=>{
  const lang=e.target.value;
  const title={en:"Protocol Library",te:"ప్రోటోకాల్ లైబ్రరీ",hi:"प्रोटोकॉल लाइब्रेरी"}[lang];
  document.querySelector(".hero h1").innerHTML=title+" <span></span>";
  if(lang!=="en") alert(lang==="te"?"తెలుగు UI translation framework is ready.":"हिन्दी UI translation framework is ready.");
};
$("mobileMenu").onclick=()=>document.querySelector(".sidebar").style.display=document.querySelector(".sidebar").style.display==="block"?"none":"block";
renderFilters();renderCategories();renderPriority();renderPath();renderTable();
