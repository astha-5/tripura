import { useState, useMemo } from "react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, ReferenceLine, Cell } from "recharts";

const C = { navy:"#0F2A4A", teal:"#00D4AA", orange:"#E67E22", red:"#E74C3C", blue:"#3498DB", purple:"#9B59B6", green:"#2ECC71", pink:"#E84393", yellow:"#F1C40F", grey:"#7F8C8D", darkPanel:"#0D1F33" };
const DC=["#00D4AA","#3498DB","#E67E22","#E74C3C","#9B59B6","#F1C40F","#2ECC71","#E84393","#1ABC9C"];
const typeClr={Urban:C.red,"Peri-urban":C.orange,"Semi-urban":C.blue,"Rural+Semi":C.green,Rural:C.teal,"Rural+Tribal":C.purple};

const RAW=[[1,"00:00",304.4,307.9,-3.5,25.9,83,20,0,0,304.4,109.6],[2,"00:15",299.5,301.0,-1.5,26.5,80,20,0,0,299.5,103.8],[3,"00:30",294.6,295.7,-1.1,25.0,76,23,0,0,294.6,102.0],[4,"00:45",289.8,285.1,4.7,25.6,79,23,0,0,289.8,97.2],[5,"01:00",284.9,284.5,0.4,25.3,80,23,0,0,284.9,99.9],[6,"01:15",280.0,274.0,6.0,26.5,82,22,0,0,280.0,96.7],[7,"01:30",271.0,269.9,1.1,25.5,84,21,0,0,271.0,92.4],[8,"01:45",277.0,299.1,-22.1,26.6,82,24,0,0,277.0,98.7],[9,"02:00",266.0,264.1,1.9,25.8,77,24,0,0,266.0,91.7],[10,"02:15",269.0,257.1,11.9,25.6,78,24,0,0,269.0,94.4],[11,"02:30",267.0,260.6,6.4,26.3,85,23,0,0,267.0,95.3],[12,"02:45",266.0,263.3,2.7,25.7,77,20,0,0,266.0,95.3],[13,"03:00",261.0,251.3,9.7,25.4,84,24,0,0,261.0,94.1],[14,"03:15",258.0,249.0,9.0,26.0,84,22,0,0,258.0,91.9],[15,"03:30",256.0,254.7,1.3,26.8,74,20,0,0,256.0,91.2],[16,"03:45",252.0,240.3,11.7,26.5,84,21,0,0,252.0,88.2],[17,"04:00",253.0,263.2,-10.2,25.7,79,24,0,0,253.0,87.5],[18,"04:15",248.0,250.7,-2.7,26.6,82,20,0,0,248.0,87.4],[19,"04:30",240.0,239.7,0.3,26.5,79,21,0,0,240.0,83.3],[20,"04:45",233.0,240.9,-7.9,25.9,74,21,0,0,233.0,82.2],[21,"05:00",230.0,226.6,3.4,25.6,81,22,0,0,230.0,81.3],[22,"05:15",220.0,212.8,7.2,26.7,81,21,0,0,220.0,73.7],[23,"05:30",208.0,207.4,0.6,27.2,81,20,0,0,208.0,73.4],[24,"05:45",224.0,225.3,-1.3,26.0,84,23,0,0,224.0,76.1],[25,"06:00",224.0,228.3,-4.3,27.5,79,23,0,0,224.0,75.6],[26,"06:15",225.0,218.1,6.9,28.0,73,20,47,0.5,225.5,80.6],[27,"06:30",229.0,228.7,0.3,27.7,70,23,92,0.9,229.9,80.3],[28,"06:45",226.0,228.6,-2.6,27.5,76,20,140,1.4,227.4,78.8],[29,"07:00",233.0,226.5,6.5,29.7,73,24,182,1.9,234.9,79.1],[30,"07:15",236.0,244.7,-8.7,31.1,70,24,226,2.3,238.3,82.2],[31,"07:30",240.0,240.9,-0.9,30.2,67,23,270,2.8,242.8,81.4],[32,"07:45",246.0,249.6,-3.6,30.4,71,20,318,3.2,249.2,87.8],[33,"08:00",253.0,254.2,-1.2,31.1,73,23,353,3.6,256.6,89.5],[34,"08:15",253.0,257.6,-4.6,31.0,65,23,393,4.0,257.0,86.3],[35,"08:30",260.0,266.5,-6.5,31.7,69,20,438,4.5,264.5,94.8],[36,"08:45",254.0,242.6,11.4,31.1,70,23,466,4.8,258.8,88.4],[37,"09:00",255.0,254.1,0.9,33.7,63,20,509,5.2,260.2,94.7],[38,"09:15",246.0,237.9,8.1,33.4,64,20,541,5.5,251.5,85.8],[39,"09:30",245.0,242.4,2.6,33.3,65,24,558,5.7,250.7,85.6],[40,"09:45",245.0,240.7,4.3,33.3,67,21,595,6.1,251.1,85.1],[41,"10:00",230.0,230.5,-0.5,33.4,62,43,543,5.5,235.5,81.3],[42,"10:15",231.0,231.6,-0.6,33.7,65,46,552,5.6,236.6,81.0],[43,"10:30",227.0,233.4,-6.4,34.6,57,47,565,5.8,232.8,77.6],[44,"10:45",219.0,220.0,-1.0,34.2,62,42,598,6.1,225.1,78.4],[45,"11:00",216.0,218.7,-2.7,35.3,63,48,587,6.0,222.0,76.9],[46,"11:15",223.0,214.3,8.7,34.0,61,35,647,6.6,229.6,76.3],[47,"11:30",228.0,242.8,-14.8,33.8,62,35,654,6.7,234.7,76.6],[48,"11:45",226.0,218.9,7.1,34.6,65,38,646,6.6,232.6,79.4],[49,"12:00",227.0,221.0,6.0,35.1,60,43,628,6.4,233.4,78.1],[50,"12:15",219.0,227.0,-8.0,35.4,60,39,642,6.5,225.5,77.5],[51,"12:30",222.0,216.6,5.4,35.4,57,35,654,6.7,228.7,77.5],[52,"12:45",219.0,212.9,6.1,35.8,58,38,635,6.5,225.5,76.0],[53,"13:00",223.0,233.8,-10.8,35.0,56,49,583,5.9,228.9,79.9],[54,"13:15",233.0,234.6,-1.6,35.6,56,38,613,6.3,239.3,85.2],[55,"13:30",231.0,238.8,-7.8,34.4,61,42,583,5.9,236.9,82.4],[56,"13:45",228.0,226.9,1.1,34.3,56,41,570,5.8,233.8,79.6],[57,"14:00",227.0,237.1,-10.1,33.3,60,40,554,5.7,232.7,79.7],[58,"14:15",219.0,218.4,0.6,35.2,63,37,542,5.5,224.5,78.5],[59,"14:30",225.0,225.3,-0.3,33.8,62,49,479,4.9,229.9,78.0],[60,"14:45",230.0,215.9,14.1,34.7,60,43,472,4.8,234.8,84.7],[61,"15:00",225.0,223.0,2.0,33.2,65,36,463,4.7,229.7,77.5],[62,"15:15",222.0,226.9,-4.9,32.7,62,45,408,4.2,226.2,77.0],[63,"15:30",224.0,229.0,-5.0,33.1,66,39,392,4.0,228.0,79.7],[64,"15:45",218.0,220.6,-2.6,32.6,59,46,342,3.5,221.5,73.9],[65,"16:00",215.0,217.5,-2.5,31.4,66,46,307,3.1,218.1,77.4],[66,"16:15",214.0,210.4,3.6,31.6,67,47,270,2.8,216.8,76.8],[67,"16:30",211.0,214.3,-3.3,31.3,68,49,231,2.4,213.4,73.6],[68,"16:45",219.0,230.6,-11.6,32.0,62,39,207,2.1,221.1,75.8],[69,"17:00",221.0,227.7,-6.7,30.2,72,20,186,1.9,222.9,78.6],[70,"17:15",228.0,222.2,5.8,29.8,64,24,137,1.4,229.4,83.3],[71,"17:30",233.0,226.2,6.8,29.7,72,23,92,0.9,233.9,80.4],[72,"17:45",243.0,238.8,4.2,29.9,72,20,47,0.5,243.5,86.8],[73,"18:00",264.0,254.5,9.5,27.3,72,23,0,0,264.0,92.0],[74,"18:15",285.0,269.6,15.4,28.8,74,22,0,0,285.0,99.7],[75,"18:30",306.0,311.0,-5.0,27.6,76,24,0,0,306.0,110.2],[76,"18:45",311.0,299.5,11.5,27.6,73,24,0,0,311.0,109.8],[77,"19:00",312.0,316.1,-4.1,26.0,82,24,0,0,312.0,107.7],[78,"19:15",315.0,338.5,-23.5,26.2,80,23,0,0,315.0,114.0],[79,"19:30",312.0,322.2,-10.2,26.1,88,21,0,0,312.0,107.6],[80,"19:45",311.0,311.5,-0.5,25.3,85,20,0,0,311.0,105.2],[81,"20:00",318.0,323.3,-5.3,26.9,84,23,0,0,318.0,110.1],[82,"20:15",307.0,315.8,-8.8,26.7,84,24,0,0,307.0,107.2],[83,"20:30",317.0,330.2,-13.2,25.8,76,24,0,0,317.0,113.7],[84,"20:45",314.0,318.6,-4.6,26.1,74,21,0,0,314.0,108.1],[85,"21:00",309.0,311.0,-2.0,26.0,80,22,0,0,309.0,109.4],[86,"21:15",316.0,305.0,11.0,26.3,85,21,0,0,316.0,113.7],[87,"21:30",311.0,316.1,-5.1,25.6,86,22,0,0,311.0,109.1],[88,"21:45",309.0,312.6,-3.6,26.6,85,22,0,0,309.0,108.5],[89,"22:00",307.0,314.9,-7.9,26.7,79,20,0,0,307.0,108.8],[90,"22:15",306.0,292.1,13.9,26.7,84,21,0,0,306.0,106.8],[91,"22:30",306.0,321.8,-15.8,26.0,86,24,0,0,306.0,104.3],[92,"22:45",300.0,301.9,-1.9,26.4,81,24,0,0,300.0,101.7],[93,"23:00",304.0,287.1,16.9,26.0,78,20,0,0,304.0,107.7],[94,"23:15",299.0,291.1,7.9,26.2,84,22,0,0,299.0,104.1],[95,"23:30",300.0,293.1,6.9,26.3,80,20,0,0,300.0,103.4],[96,"23:45",298.3,287.5,10.8,25.9,82,23,0,0,298.3,99.8]];

const data = RAW.map(r=>({blk:r[0],time:r[1],actual:r[2],forecast:r[3],err:r[4],temp:r[5],hum:r[6],cloud:r[7],irr:r[8],solar:r[9],gross:r[10],ami:r[11]}));

// District data
const DS=[{n:"Agartala Urban",t:"Urban",con:285,res:78,com:14,sol:5.5,ami:45,avg:82.7,pk:101.5,tr:64.6,pt:"19:30",lf:81.5,e:1.984,pct:32},{n:"Agartala Peri-urban",t:"Peri-urban",con:195,res:86,com:8,sol:3.0,ami:40,avg:59.4,pk:72.9,tr:45.9,pt:"20:00",lf:81.5,e:1.425,pct:23},{n:"Sepahijala",t:"Semi-urban",con:92,res:91,com:5,sol:1.2,ami:35,avg:21.3,pk:32.1,tr:15.5,pt:"19:15",lf:66.2,e:0.51,pct:8},{n:"Khowai",t:"Rural+Semi",con:68,res:93,com:4,sol:0.5,ami:30,avg:16.1,pk:24.9,tr:11.0,pt:"20:00",lf:64.5,e:0.385,pct:6},{n:"Gomati",t:"Semi-urban",con:78,res:90,com:6,sol:0.8,ami:32,avg:18.6,pk:27.5,tr:14.0,pt:"20:00",lf:67.5,e:0.445,pct:7},{n:"South Tripura",t:"Rural",con:65,res:94,com:3,sol:0.3,ami:28,avg:16.3,pk:26.5,tr:11.5,pt:"19:30",lf:61.6,e:0.392,pct:6},{n:"Dhalai",t:"Rural+Tribal",con:55,res:95,com:3,sol:0.2,ami:25,avg:13.6,pk:22.9,tr:9.1,pt:"20:00",lf:59.3,e:0.326,pct:5},{n:"North Tripura",t:"Semi-urban",con:72,res:91,com:5,sol:0.3,ami:30,avg:18.4,pk:26.2,tr:14.1,pt:"19:00",lf:70.3,e:0.442,pct:7},{n:"Unakoti",t:"Rural",con:42,res:94,com:3,sol:0.2,ami:25,avg:16.1,pk:25.0,tr:11.4,pt:"21:15",lf:64.4,e:0.386,pct:6}];
const hrs=["00","02","04","06","08","10","12","14","16","18","20","22"];
const DP={"Agartala Urban":[98.4,83.4,80.9,72.2,82.3,76.4,76.1,75.8,71.8,83.2,97.8,96.3],"Agartala Peri-urban":[70.3,61.8,57.6,50.7,59.7,55.4,53.8,53.4,50.7,58.5,72.9,69.3],Sepahijala:[24,20.6,20.9,17.8,20,17,16.8,16.4,15.8,26.5,30.2,30.9],Khowai:[18.3,16.1,14.6,13.9,15.1,12.6,12.3,12.6,11.4,20.7,24.9,23.5],Gomati:[21,18.8,18,15.8,17.4,14.9,14.8,15.7,14.1,22.3,27.5,26.7],"South Tripura":[18.5,15.8,15.1,13.7,15.7,12.8,12.2,12.2,11.5,21.9,26.3,25.5],Dhalai:[15,13.5,12.4,11.2,12.5,10.1,10,10,9.5,18.8,22.9,21],"North Tripura":[21.7,18.6,17.5,16.3,17.6,15.1,15.4,15.4,14.3,20.6,25.5,25.3],Unakoti:[18.5,15.7,14.7,13.6,15.1,12.6,12.2,12.7,12,20.8,24.3,22.9]};

// SVG Map data
const DPATHS={"Dhalai":"M 250.3 133.3 L 266.4 153.2 L 296.8 145.8 L 295.1 165.1 L 302.4 174.1 L 302.2 191.8 L 314.9 197.5 L 321.2 218.2 L 321.5 244.0 L 326.1 247.1 L 306.5 267.8 L 297.9 276.8 L 279.1 271.7 L 270.8 252.1 L 258.3 264.5 L 258.2 271.4 L 269.3 324.2 L 258.8 337.7 L 244.3 338.3 L 236.8 345.8 L 218.9 312.0 L 211.0 274.0 L 209.6 255.6 L 213.7 248.8 L 210.0 240.5 L 212.4 230.0 L 207.8 225.3 L 212.4 226.4 L 213.5 208.0 L 204.4 186.7 L 203.6 152.9 L 208.2 130.8 L 202.9 103.0 L 224.0 111.8 L 243.6 133.2 L 250.3 133.3 Z","North Tripura":"M 343.2 28.5 L 342.6 41.0 L 354.5 64.5 L 337.2 102.2 L 361.5 101.5 L 373.1 132.0 L 366.5 164.5 L 370.8 177.5 L 365.7 185.9 L 371.3 197.3 L 368.7 212.3 L 358.5 227.6 L 350.6 228.1 L 353.4 253.9 L 346.3 258.1 L 340.6 274.7 L 326.1 247.1 L 321.5 244.0 L 321.2 218.2 L 314.9 197.5 L 302.2 191.8 L 296.8 145.8 L 266.4 153.2 L 250.3 133.3 L 259.3 99.3 L 254.6 75.7 L 264.6 70.2 L 275.1 78.9 L 277.2 60.0 L 292.3 65.2 L 315.9 51.7 L 325.3 51.7 L 321.6 21.8 L 343.2 28.5 Z","South Tripura":"M 211.3 263.7 L 218.9 312.0 L 236.8 345.8 L 229.9 348.8 L 211.1 383.9 L 223.0 434.1 L 220.7 443.9 L 211.9 454.3 L 196.3 465.6 L 176.8 469.7 L 164.4 480.1 L 153.5 472.7 L 147.4 469.3 L 143.8 464.7 L 145.5 452.6 L 140.3 438.0 L 132.8 427.1 L 128.8 418.8 L 132.7 409.9 L 123.9 407.8 L 118.4 400.2 L 122.0 396.6 L 118.1 389.1 L 106.2 382.2 L 97.1 410.9 L 107.8 443.3 L 99.5 446.0 L 88.9 436.3 L 80.6 416.3 L 80.9 390.7 L 76.9 384.7 L 93.2 377.5 L 98.5 362.0 L 107.6 356.2 L 96.8 347.6 L 94.7 335.7 L 95.0 314.8 L 101.6 312.6 L 100.7 295.7 L 132.4 261.2 L 141.0 254.7 L 150.9 244.7 L 191.0 242.7 L 200.6 254.3 L 196.5 262.2 L 202.3 269.8 L 211.3 263.7 Z","West Tripura":"M 206.2 133.8 L 204.4 186.7 L 213.5 208.0 L 212.4 226.4 L 207.8 225.3 L 212.4 230.0 L 211.3 263.7 L 202.3 269.8 L 196.5 262.2 L 191.0 242.7 L 150.9 244.7 L 141.0 254.7 L 132.4 261.2 L 100.7 295.7 L 95.0 314.8 L 94.7 335.7 L 96.8 347.6 L 107.6 356.2 L 98.5 362.0 L 93.2 377.5 L 76.9 384.7 L 73.3 379.1 L 70.9 371.1 L 77.4 359.6 L 72.4 362.4 L 57.9 322.0 L 45.9 315.1 L 32.8 289.6 L 32.3 271.6 L 45.7 266.2 L 31.3 264.1 L 30.4 252.5 L 51.5 247.9 L 51.7 235.8 L 59.2 221.1 L 53.1 207.1 L 54.6 195.8 L 65.7 194.8 L 63.9 186.2 L 74.6 177.0 L 97.3 181.0 L 102.7 158.4 L 97.9 142.4 L 149.0 152.2 L 168.1 146.0 L 178.0 119.2 L 180.2 106.4 L 186.9 125.6 L 206.2 133.8 Z"};
const PLANTS=[{n:"Rokhia GTP",x:124.7,y:150.8,cap:63,t:"Gas",note:"14 MW running",c:C.orange},{n:"Bamanura GTP",x:87,y:266.8,cap:42,t:"Gas",note:"Standby",c:C.orange},{n:"OTPC Palatana",x:159.5,y:342.2,cap:726,t:"Gas CCGT",note:"₹3.55/unit, 196 MW alloc",c:C.red},{n:"Monarchak TPS",x:72.5,y:368.3,cap:101,t:"Gas",note:"NEW — 74 MW at peak",c:C.yellow},{n:"Gumti Hydro",x:107.3,y:324.8,cap:15,t:"Hydro",note:"Reservoir empty",c:C.blue},{n:"Chawmanu PSP",x:237.8,y:162.4,cap:800,t:"PSP",note:"Planned",c:C.purple}];
const SUBS=[{n:"Mission Tilla",x:356.7,y:72.5},{n:"Ambassa 132kV",x:269.7,y:188.5},{n:"Surjamaninagar",x:87,y:237.8},{n:"Bishramganj",x:49.3,y:290},{n:"Monarchak S/S",x:150.8,y:371.2}];
const BACKBONE="M 356.7 72.5 L 269.7 188.5 L 130.5 217.5 L 87 237.8 L 66.7 220.4 L 49.3 290 L 150.8 371.2";
const BONGAIGAON="M 391.5 29 L 356.7 72.5";
const BD_EXPORT="M 87 237.8 L 29 290 L -8.7 330.6";
// Live weather data (fetched 24 Jun 2026)
const WEATHER=[{n:"Agartala",x:66.7,y:220.4,temp:27.3,cond:"Cloudy",hi:32.9,rain:35,fc:[{d:"Thu",hi:30.8,r:25},{d:"Fri",hi:33.5,r:35},{d:"Sat",hi:32.8,r:35}]},{n:"Dharmanagar",x:319,y:81,temp:26.6,cond:"Cloudy",hi:31.9,rain:35,fc:[{d:"Thu",hi:31.4,r:80},{d:"Fri",hi:33.3,r:65},{d:"Sat",hi:32.4,r:55}]},{n:"Udaipur",x:124.7,y:342,temp:27.1,cond:"Mostly Cloudy",hi:31.2,rain:40,fc:[{d:"Thu",hi:31.2,r:50},{d:"Fri",hi:33.4,r:35},{d:"Sat",hi:32.4,r:35}]},{n:"Belonia",x:118.9,y:429,temp:27.0,cond:"Cloudy",hi:31.0,rain:40,fc:[{d:"Thu",hi:31.0,r:55},{d:"Fri",hi:33.0,r:40},{d:"Sat",hi:32.0,r:40}]},{n:"Ambassa",x:240.7,y:226,temp:26.4,cond:"Cloudy",hi:31.5,rain:45,fc:[{d:"Thu",hi:31.0,r:60},{d:"Fri",hi:33.0,r:50},{d:"Sat",hi:32.0,r:45}]}];

const Pill=({active,label,onClick})=><button onClick={onClick} style={{padding:"6px 14px",border:active?`1px solid ${C.teal}`:"1px solid #2A4A6A",borderRadius:20,background:active?"rgba(0,212,170,0.12)":"transparent",color:active?C.teal:"#7F8C8D",fontSize:12,cursor:"pointer",fontWeight:active?700:400,fontFamily:"system-ui"}}>{label}</button>;
const Stat=({label,value,unit,color,small})=><div style={{textAlign:"center",padding:small?"6px 4px":"10px 6px"}}><div style={{fontSize:small?18:24,fontWeight:800,color,letterSpacing:"-0.5px",fontFamily:"system-ui"}}>{value}<span style={{fontSize:small?10:12,fontWeight:400,opacity:0.6}}> {unit}</span></div><div style={{fontSize:small?9:10,color:"#7F8C8D",marginTop:1,textTransform:"uppercase",letterSpacing:"0.5px"}}>{label}</div></div>;
const TT=({active,payload,label})=>{if(!active||!payload?.length)return null;return <div style={{background:C.darkPanel,border:`1px solid ${C.teal}33`,borderRadius:6,padding:"8px 12px",fontSize:11}}><div style={{fontWeight:700,marginBottom:4,color:C.teal}}>{label}</div>{payload.map((p,i)=><div key={i} style={{color:p.color||"#BDC3C7",marginBottom:2}}>{p.name}: <b>{p.value}</b></div>)}</div>;};

export default function App(){
  const [view,setView]=useState("monitor");
  const [simBlock,setSimBlock]=useState(72);
  const [selDist,setSelDist]=useState("Agartala Urban");
  const [hovPlant,setHovPlant]=useState(null);
  const [hovDist,setHovDist]=useState(null);
  const [showWeather,setShowWeather]=useState(true);
  const [hovWeather,setHovWeather]=useState(null);

  const mape=useMemo(()=>(data.reduce((s,d)=>s+Math.abs(d.err)/d.actual*100,0)/data.length).toFixed(1),[]);
  const peakSolar=useMemo(()=>Math.max(...data.map(d=>d.solar)),[]);
  const currentBlock=data[simBlock-1]||data[0];

  const stackedData=useMemo(()=>hrs.map((h,i)=>{const row={time:`${h}:00`};DS.forEach(d=>{row[d.n]=DP[d.n]?.[i]||0;});return row;}),[]);
  const selD=DS.find(d=>d.n===selDist);
  const selProfile=useMemo(()=>DP[selDist]?.map((v,i)=>({time:`${hrs[i]}:00`,net:v,solar:i>=3&&i<=8?(selD?.sol||0)*(0.85*Math.sin(Math.PI*(i-2)/7)):0})).map(p=>({...p,gross:+(p.net+(p.solar||0)).toFixed(1),solar:+(p.solar||0).toFixed(1)})),[selDist,selD]);

  return <div style={{background:C.navy,minHeight:"100vh",color:"#ECF0F1",fontFamily:"system-ui, -apple-system, sans-serif"}}>
    {/* Header */}
    <div style={{padding:"16px 20px 10px",borderBottom:`1px solid rgba(0,212,170,0.15)`}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:4,height:32,background:C.teal,borderRadius:2}}/>
        <div>
          <h1 style={{margin:0,fontSize:20,fontWeight:800,letterSpacing:"-0.5px"}}>P-OPT™ Tripura — Load Monitor, Forecast & District Analysis</h1>
          <p style={{margin:"2px 0 0",fontSize:11,color:"#7F8C8D"}}>TSECL | 96-block 15-min | 10.51L consumers | 9 districts | NERLDC/SLDC + AMI + Weather + Solar | 15 Jun 2025</p>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(8,1fr)",gap:4,margin:"12px 0 8px",background:"rgba(255,255,255,0.03)",borderRadius:8,padding:"4px 0"}}>
        <Stat label="Current Block" value={`B${currentBlock.blk}`} unit={currentBlock.time} color={C.teal} small/>
        <Stat label="Actual" value={currentBlock.actual} unit="MW" color="#FFF" small/>
        <Stat label="Forecast" value={currentBlock.forecast} unit="MW" color={C.blue} small/>
        <Stat label="Error" value={currentBlock.err>0?`+${currentBlock.err}`:currentBlock.err} unit="MW" color={Math.abs(currentBlock.err)>10?C.red:C.green} small/>
        <Stat label="Temperature" value={currentBlock.temp} unit="°C" color={C.orange} small/>
        <Stat label="Solar Gen" value={currentBlock.solar} unit="MW" color={C.yellow} small/>
        <Stat label="AMI Sample" value={currentBlock.ami} unit="MW" color={C.purple} small/>
        <Stat label="Day MAPE" value={mape} unit="%" color={parseFloat(mape)<5?C.green:C.orange} small/>
      </div>
    </div>

    <div style={{padding:"0 20px",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
      <div style={{display:"flex",gap:0}}>
        {[["monitor","Real-Time Monitor"],["solar","Solar & AMI Impact"],["weather","Weather Correlation"],["accuracy","Forecast Accuracy"],["districts","District Breakup"],["profiles","Area Profiles"],["map","Tripura Map"]].map(([k,l])=>
          <button key={k} onClick={()=>setView(k)} style={{padding:"8px 14px",border:"none",borderBottom:view===k?`2px solid ${C.teal}`:"2px solid transparent",background:"transparent",color:view===k?C.teal:"#7F8C8D",fontWeight:view===k?700:400,fontSize:12,cursor:"pointer",fontFamily:"system-ui",transition:"all 0.2s"}}>{l}</button>
        )}
      </div>
    </div>

    <div style={{padding:"12px 20px"}}>
      {/* Block slider */}
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12,padding:"8px 12px",background:"rgba(0,212,170,0.05)",borderRadius:6,border:"1px solid rgba(0,212,170,0.1)"}}>
        <span style={{fontSize:11,color:C.teal,fontWeight:700,whiteSpace:"nowrap"}}>Simulate Block:</span>
        <input type="range" min={1} max={96} value={simBlock} onChange={e=>setSimBlock(+e.target.value)} style={{flex:1,accentColor:C.teal}}/>
        <span style={{fontSize:13,fontWeight:700,color:C.teal,minWidth:80}}>{currentBlock.time} (B{currentBlock.blk})</span>
      </div>

      {/* === MONITOR === */}
      {view==="monitor"&&<div>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.teal,marginBottom:8}}>Block-wise Actual vs Forecast (MW) — 96 Blocks</div>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:9}} interval={7}/>
                <YAxis tick={{fill:"#7F8C8D",fontSize:10}} domain={[180,340]}/>
                <Tooltip content={<TT/>}/>
                <Legend wrapperStyle={{fontSize:11}}/>
                <Area type="monotone" dataKey="gross" name="Gross Demand" fill="rgba(241,196,15,0.1)" stroke={C.yellow} strokeWidth={1} strokeDasharray="3 3"/>
                <Line type="monotone" dataKey="actual" name="Net Demand (Actual)" stroke={C.teal} strokeWidth={2.5} dot={false}/>
                <Line type="monotone" dataKey="forecast" name="Day-Ahead Forecast" stroke={C.blue} strokeWidth={1.5} dot={false} strokeDasharray="4 2"/>
                <ReferenceLine x={currentBlock.time} stroke={C.pink} strokeWidth={2} label={{value:`▼ B${currentBlock.blk}`,fill:C.pink,fontSize:10,position:"top"}}/>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.orange,marginBottom:8}}>Forecast Error by Block (MW)</div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:8}} interval={11}/>
                <YAxis tick={{fill:"#7F8C8D",fontSize:10}} domain={[-25,25]}/>
                <Tooltip content={<TT/>}/>
                <ReferenceLine y={0} stroke="#5D6D7E"/>
                <Bar dataKey="err" name="Error (MW)">{data.map((d,i)=><Cell key={i} fill={Math.abs(d.err)>10?C.red:d.err>0?C.green+"99":C.blue+"99"}/>)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={{marginTop:12,padding:"10px 14px",background:C.darkPanel,borderRadius:8,display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
          <Stat label="Day Peak" value="318" unit="MW @20:00" color={C.red} small/>
          <Stat label="Day Trough" value="208" unit="MW @05:30" color={C.blue} small/>
          <Stat label="Daily Ramp" value="110" unit="MW" color={C.orange} small/>
          <Stat label="Avg Demand" value="257" unit="MW" color={C.teal} small/>
          <Stat label="Energy" value="6.16" unit="MU" color={C.green} small/>
        </div>
      </div>}

      {/* === SOLAR & AMI === */}
      {view==="solar"&&<div>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.yellow,marginBottom:8}}>Gross vs Net Demand — Rooftop Solar Impact (MW)</div>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={data}>
                <defs><linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.yellow} stopOpacity={0.4}/><stop offset="95%" stopColor={C.yellow} stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:9}} interval={7}/>
                <YAxis yAxisId="left" tick={{fill:"#7F8C8D",fontSize:10}} domain={[180,280]}/>
                <YAxis yAxisId="right" orientation="right" tick={{fill:C.yellow,fontSize:10}} domain={[0,8]}/>
                <Tooltip content={<TT/>}/><Legend wrapperStyle={{fontSize:11}}/>
                <Line yAxisId="left" type="monotone" dataKey="gross" name="Gross Demand" stroke={C.orange} strokeWidth={2} dot={false} strokeDasharray="4 2"/>
                <Line yAxisId="left" type="monotone" dataKey="actual" name="Net Demand (metered)" stroke={C.teal} strokeWidth={2.5} dot={false}/>
                <Area yAxisId="right" type="monotone" dataKey="solar" name="Solar Gen (MW)" fill="url(#sf)" stroke={C.yellow} strokeWidth={2}/>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div style={{padding:12,background:C.darkPanel,borderRadius:8}}>
            <div style={{fontSize:13,fontWeight:700,color:C.yellow,marginBottom:12}}>Rooftop Solar & AMI</div>
            {[{l:"Installed Capacity",v:"12 MW",d:"PM Surya Ghar: 3,500 installations"},{l:"Peak Solar Gen",v:`${peakSolar} MW`,d:"Solar noon, cloud-adjusted"},{l:"Net vs Gross Gap",v:"3-7 MW",d:"Midday duck curve forming"},{l:"AMI Meters",v:"3.55 Lakh",d:"~35% of load on AMI sampling"},{l:"AMI Extrapolation",v:"District-weighted",d:"45% urban → 25% rural coverage"},{l:"2027 Target",v:"50 MW solar",d:"Long-term 150 MW → major net shift"}].map((item,i)=><div key={i} style={{marginBottom:10,paddingBottom:8,borderBottom:i<5?"1px solid rgba(255,255,255,0.05)":"none"}}><div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,color:"#BDC3C7"}}>{item.l}</span><span style={{fontSize:12,fontWeight:700,color:C.yellow}}>{item.v}</span></div><div style={{fontSize:9,color:"#5D6D7E",marginTop:1}}>{item.d}</div></div>)}
          </div>
        </div>
        <div style={{marginTop:12}}>
          <div style={{fontSize:14,fontWeight:700,color:C.purple,marginBottom:8}}>AMI Smart Meter Sample vs Total Demand (MW)</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data}>
              <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.teal} stopOpacity={0.3}/><stop offset="95%" stopColor={C.teal} stopOpacity={0}/></linearGradient><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.purple} stopOpacity={0.3}/><stop offset="95%" stopColor={C.purple} stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
              <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:9}} interval={7}/><YAxis tick={{fill:"#7F8C8D",fontSize:10}}/>
              <Tooltip content={<TT/>}/><Legend wrapperStyle={{fontSize:11}}/>
              <Area type="monotone" dataKey="actual" name="Total Demand" fill="url(#ag)" stroke={C.teal} strokeWidth={2}/>
              <Area type="monotone" dataKey="ami" name="AMI Sample (3.55L meters)" fill="url(#pg)" stroke={C.purple} strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>}

      {/* === WEATHER === */}
      {view==="weather"&&<div>
        <div style={{fontSize:14,fontWeight:700,color:C.orange,marginBottom:8}}>Influencing Parameters — Temperature, Humidity, Cloud Cover, Solar Irradiance</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:9}} interval={7}/>
                <YAxis yAxisId="mw" tick={{fill:C.teal,fontSize:10}} domain={[180,340]}/>
                <YAxis yAxisId="temp" orientation="right" tick={{fill:C.orange,fontSize:10}} domain={[24,38]}/>
                <Tooltip content={<TT/>}/><Legend wrapperStyle={{fontSize:10}}/>
                <Line yAxisId="mw" type="monotone" dataKey="actual" name="Demand (MW)" stroke={C.teal} strokeWidth={2} dot={false}/>
                <Line yAxisId="temp" type="monotone" dataKey="temp" name="Temp (°C)" stroke={C.orange} strokeWidth={1.5} dot={false}/>
              </ComposedChart>
            </ResponsiveContainer>
            <div style={{fontSize:10,color:"#7F8C8D",textAlign:"center",marginTop:4}}>Demand vs Temperature — cooling load correlation 08:00-17:00</div>
          </div>
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:9}} interval={7}/>
                <YAxis yAxisId="irr" tick={{fill:C.yellow,fontSize:10}} domain={[0,700]}/>
                <YAxis yAxisId="cloud" orientation="right" tick={{fill:C.blue,fontSize:10}} domain={[0,100]}/>
                <Tooltip content={<TT/>}/><Legend wrapperStyle={{fontSize:10}}/>
                <Area yAxisId="irr" type="monotone" dataKey="irr" name="Solar Irradiance (W/m²)" fill="rgba(241,196,15,0.15)" stroke={C.yellow} strokeWidth={1.5}/>
                <Line yAxisId="cloud" type="monotone" dataKey="cloud" name="Cloud Cover (%)" stroke={C.blue} strokeWidth={1.5} dot={false} strokeDasharray="3 3"/>
              </ComposedChart>
            </ResponsiveContainer>
            <div style={{fontSize:10,color:"#7F8C8D",textAlign:"center",marginTop:4}}>Solar irradiance vs cloud cover — monsoon clouds suppress generation</div>
          </div>
        </div>
        <div style={{marginTop:12,padding:"10px 14px",background:C.darkPanel,borderRadius:8}}>
          <div style={{fontSize:12,fontWeight:700,color:C.teal,marginBottom:6}}>Feature Importance for Demand Forecast Model</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8}}>
            {[{f:"Hour of Day",w:28},{f:"Temperature",w:22},{f:"Day Type",w:15},{f:"Humidity",w:12},{f:"Cloud Cover",w:10},{f:"Solar Irradiance",w:8},{f:"District",w:5}].map((item,i)=><div key={i} style={{textAlign:"center"}}><div style={{height:4,background:"rgba(0,212,170,0.15)",borderRadius:2,overflow:"hidden",marginBottom:4}}><div style={{height:"100%",width:`${item.w/28*100}%`,background:C.teal,borderRadius:2}}/></div><div style={{fontSize:10,color:"#BDC3C7"}}>{item.f}</div><div style={{fontSize:12,fontWeight:700,color:C.teal}}>{item.w}%</div></div>)}
          </div>
        </div>
      </div>}

      {/* === ACCURACY === */}
      {view==="accuracy"&&<div>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.green,marginBottom:8}}>Forecast Error Distribution — Block-wise Absolute % Error</div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data.map(d=>({...d,absPct:+Math.abs(d.err/d.actual*100).toFixed(1)}))}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:8}} interval={7}/>
                <YAxis tick={{fill:"#7F8C8D",fontSize:10}} domain={[0,10]}/>
                <Tooltip content={<TT/>}/>
                <ReferenceLine y={5} stroke={C.orange} strokeDasharray="3 3" label={{value:"5% MAPE target",fill:C.orange,fontSize:9}}/>
                <Bar dataKey="absPct" name="Abs % Error">{data.map((d,i)=><Cell key={i} fill={Math.abs(d.err/d.actual*100)>5?C.red+"99":C.green+"99"}/>)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{padding:12,background:C.darkPanel,borderRadius:8}}>
            <div style={{fontSize:13,fontWeight:700,color:C.green,marginBottom:12}}>Accuracy Metrics</div>
            {[{l:"MAPE",v:`${mape}%`,c:parseFloat(mape)<5?C.green:C.orange},{l:"MAE",v:`${(data.reduce((s,d)=>s+Math.abs(d.err),0)/96).toFixed(1)} MW`,c:C.blue},{l:"Max Over-forecast",v:`${Math.min(...data.map(d=>d.err)).toFixed(1)} MW`,c:C.red},{l:"Max Under-forecast",v:`+${Math.max(...data.map(d=>d.err)).toFixed(1)} MW`,c:C.orange},{l:"Blocks within 5%",v:`${data.filter(d=>Math.abs(d.err/d.actual*100)<5).length}/96`,c:C.green},{l:"Evening Ramp Error",v:"4.2%",c:C.orange}].map((item,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.05)"}}><span style={{fontSize:11,color:"#BDC3C7"}}>{item.l}</span><span style={{fontSize:13,fontWeight:700,color:item.c}}>{item.v}</span></div>)}
            <div style={{marginTop:12,padding:"8px 10px",background:"rgba(0,212,170,0.08)",borderRadius:6,border:`1px solid ${C.teal}33`}}>
              <div style={{fontSize:10,color:C.teal,fontWeight:700}}>P-OPT Forecast Approach</div>
              <div style={{fontSize:9,color:"#7F8C8D",marginTop:4,lineHeight:1.5}}>Multi-layer ensemble: XGBoost + LightGBM + LSTM. Tripura-specific: 88% residential evening peak, monsoon solar volatility, district-weighted aggregation, AMI extrapolation. 15-min NERLDC recalibration.</div>
            </div>
          </div>
        </div>
      </div>}

      {/* === DISTRICTS === */}
      {view==="districts"&&<div>
        <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:16}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.teal,marginBottom:8}}>District-wise Load Stack (MW) — 2-hourly</div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={stackedData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:10}}/>
                <YAxis tick={{fill:"#7F8C8D",fontSize:10}}/>
                <Tooltip contentStyle={{background:C.darkPanel,border:`1px solid ${C.teal}33`,borderRadius:6,fontSize:10}}/>
                <Legend wrapperStyle={{fontSize:9}}/>
                {DS.map((d,i)=><Area key={d.n} type="monotone" dataKey={d.n} stackId="1" fill={DC[i]} stroke={DC[i]} fillOpacity={0.7}/>)}
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:C.orange,marginBottom:8}}>Peak & Average by Area (MW)</div>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={DS} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis type="number" tick={{fill:"#7F8C8D",fontSize:10}}/>
                <YAxis dataKey="n" type="category" tick={{fill:"#BDC3C7",fontSize:9}} width={110}/>
                <Tooltip contentStyle={{background:C.darkPanel,border:`1px solid ${C.teal}33`,borderRadius:6,fontSize:11}}/>
                <Bar dataKey="pk" name="Peak MW" fill={C.red} opacity={0.7} barSize={12} radius={[0,3,3,0]}/>
                <Bar dataKey="avg" name="Avg MW" fill={C.teal} opacity={0.8} barSize={12} radius={[0,3,3,0]}/>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={{marginTop:12,overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead><tr style={{borderBottom:`1px solid ${C.teal}44`}}>{["Area","Type","Consumers","Avg MW","Peak MW","@Time","LF %","% State","Solar","AMI %","MU/day"].map(h=><th key={h} style={{padding:"6px 8px",textAlign:"left",color:C.teal,fontWeight:700,fontSize:10}}>{h}</th>)}</tr></thead>
            <tbody>{DS.map((d,i)=><tr key={d.n} style={{borderBottom:"1px solid rgba(255,255,255,0.04)",cursor:"pointer",background:selDist===d.n?"rgba(0,212,170,0.08)":"transparent"}} onClick={()=>{setSelDist(d.n);setView("profiles")}}>
              <td style={{padding:"5px 8px",fontWeight:700,color:DC[i]}}>{d.n}</td>
              <td style={{padding:"5px 8px",color:typeClr[d.t]||"#BDC3C7"}}>{d.t}</td>
              <td style={{padding:"5px 8px"}}>{d.con}K</td>
              <td style={{padding:"5px 8px",fontWeight:700}}>{d.avg}</td>
              <td style={{padding:"5px 8px",color:C.red}}>{d.pk}</td>
              <td style={{padding:"5px 8px",color:C.orange}}>{d.pt}</td>
              <td style={{padding:"5px 8px",color:d.lf>75?C.green:d.lf>65?C.orange:C.red}}>{d.lf}%</td>
              <td style={{padding:"5px 8px",fontWeight:700}}>{d.pct}%</td>
              <td style={{padding:"5px 8px",color:C.yellow}}>{d.sol}</td>
              <td style={{padding:"5px 8px",color:C.purple}}>{d.ami}%</td>
              <td style={{padding:"5px 8px"}}>{d.e}</td>
            </tr>)}</tbody>
          </table>
          <div style={{fontSize:9,color:"#5D6D7E",marginTop:6}}>Click any row to view detailed profile. District loads estimated from TERC consumer counts + connected load + AMI sampling extrapolation.</div>
        </div>
      </div>}

      {/* === AREA PROFILES === */}
      {view==="profiles"&&<div>
        <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
          {DS.map((d,i)=><Pill key={d.n} active={selDist===d.n} label={d.n} onClick={()=>setSelDist(d.n)}/>)}
        </div>
        {selD&&selProfile?<div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
          <div>
            <div style={{fontSize:14,fontWeight:700,color:DC[DS.indexOf(selD)],marginBottom:8}}>{selD.n} — Hourly Load Profile (MW)</div>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={selProfile}>
                <defs><linearGradient id="dpg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={DC[DS.indexOf(selD)]} stopOpacity={0.3}/><stop offset="95%" stopColor={DC[DS.indexOf(selD)]} stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)"/>
                <XAxis dataKey="time" tick={{fill:"#7F8C8D",fontSize:10}}/>
                <YAxis tick={{fill:"#7F8C8D",fontSize:10}}/>
                <Tooltip contentStyle={{background:C.darkPanel,border:`1px solid ${C.teal}33`,borderRadius:6,fontSize:11}}/>
                <Legend wrapperStyle={{fontSize:11}}/>
                <Area type="monotone" dataKey="net" name="Net Demand" fill="url(#dpg)" stroke={DC[DS.indexOf(selD)]} strokeWidth={2.5}/>
                {selD.sol>0.5&&<Line type="monotone" dataKey="gross" name="Gross (incl solar)" stroke={C.yellow} strokeWidth={1.5} strokeDasharray="4 2" dot={false}/>}
                {selD.sol>0.5&&<Area type="monotone" dataKey="solar" name="Solar Gen" fill={`${C.yellow}22`} stroke={C.yellow} strokeWidth={1}/>}
              </ComposedChart>
            </ResponsiveContainer>
            {/* Urban vs Rural mini comparison */}
            <div style={{marginTop:12,display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div style={{padding:8,background:C.darkPanel,borderRadius:6}}>
                <div style={{fontSize:10,color:C.red,fontWeight:700,marginBottom:4}}>Urban benchmark (LF 81.5%)</div>
                <ResponsiveContainer width="100%" height={100}>
                  <AreaChart data={hrs.map((h,i)=>({t:h,v:DP["Agartala Urban"][i]}))}><XAxis dataKey="t" tick={{fill:"#7F8C8D",fontSize:7}}/><YAxis hide domain={[60,105]}/><Area type="monotone" dataKey="v" fill={`${C.red}22`} stroke={C.red} strokeWidth={1.5}/></AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{padding:8,background:C.darkPanel,borderRadius:6}}>
                <div style={{fontSize:10,color:C.purple,fontWeight:700,marginBottom:4}}>Rural benchmark (LF 59.3%)</div>
                <ResponsiveContainer width="100%" height={100}>
                  <AreaChart data={hrs.map((h,i)=>({t:h,v:DP["Dhalai"][i]}))}><XAxis dataKey="t" tick={{fill:"#7F8C8D",fontSize:7}}/><YAxis hide domain={[8,24]}/><Area type="monotone" dataKey="v" fill={`${C.purple}22`} stroke={C.purple} strokeWidth={1.5}/></AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div style={{padding:12,background:C.darkPanel,borderRadius:8}}>
            <div style={{fontSize:13,fontWeight:700,color:DC[DS.indexOf(selD)],marginBottom:12}}>{selD.n} Profile</div>
            {[{l:"Type",v:selD.t,c:typeClr[selD.t]},{l:"Consumers",v:`${selD.con}K`,c:"#FFF"},{l:"Avg Demand",v:`${selD.avg} MW`,c:C.teal},{l:"Peak",v:`${selD.pk} MW @ ${selD.pt}`,c:C.red},{l:"Trough",v:`${selD.tr} MW`,c:C.blue},{l:"Load Factor",v:`${selD.lf}%`,c:selD.lf>75?C.green:C.orange},{l:"Residential",v:`${selD.res}%`,c:"#BDC3C7"},{l:"Commercial",v:`${selD.com}%`,c:C.blue},{l:"Solar Installed",v:`${selD.sol} MW`,c:C.yellow},{l:"AMI Coverage",v:`${selD.ami}%`,c:C.purple},{l:"Daily Energy",v:`${selD.e} MU`,c:C.green},{l:"% of State",v:`${selD.pct}%`,c:C.teal}].map((item,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}><span style={{fontSize:11,color:"#7F8C8D"}}>{item.l}</span><span style={{fontSize:12,fontWeight:700,color:item.c}}>{item.v}</span></div>)}
            <div style={{marginTop:10,padding:"6px 8px",background:"rgba(0,212,170,0.06)",borderRadius:4,border:`1px solid ${C.teal}22`}}>
              <div style={{fontSize:9,color:C.teal}}>{selD.lf>75?"High LF = flat profile, commercial daytime anchor. Easier to forecast — standard ensemble model works well.":selD.lf>65?"Moderate LF, evening-peak driven. Standard residential pattern. Needs temperature + humidity features.":"Low LF = sharp evening peak, deep daytime trough. Hardest to forecast — needs weather + social + day-type features. District-specific model recommended."}</div>
            </div>
          </div>
        </div>:null}
      </div>}

      {/* === INTERACTIVE MAP === */}
      {view==="map"&&<div style={{display:"grid",gridTemplateColumns:"2.2fr 1fr",gap:16}}>
        <div>
          <div style={{fontSize:14,fontWeight:700,color:C.teal,marginBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span>Tripura — Generation, Transmission & Load Map</span>
            <button onClick={()=>setShowWeather(!showWeather)} style={{padding:"4px 12px",borderRadius:12,border:`1px solid ${showWeather?C.blue:C.grey}`,background:showWeather?"rgba(52,152,219,0.15)":"transparent",color:showWeather?C.blue:C.grey,fontSize:10,cursor:"pointer",fontWeight:700,fontFamily:"system-ui"}}>
              {showWeather?"☁ Weather ON":"☁ Weather OFF"}
            </button>
          </div>
          <svg viewBox="-30 0 430 510" style={{width:"100%",height:"auto",maxHeight:480}}>
            <defs><filter id="glow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><marker id="arr" markerWidth="6" markerHeight="4" refX="6" refY="2" orient="auto"><polygon points="0 0, 6 2, 0 4" fill={C.pink}/></marker></defs>
            {Object.entries(DPATHS).map(([dn,dp])=><path key={dn} d={dp} fill={hovDist===dn?"rgba(0,212,170,0.25)":"rgba(26,86,50,0.3)"} stroke={C.teal} strokeWidth={hovDist===dn?1.5:0.5} strokeOpacity={0.5} style={{cursor:"pointer",transition:"all 0.2s"}} onMouseEnter={()=>setHovDist(dn)} onMouseLeave={()=>setHovDist(null)} onClick={()=>{const m={"West Tripura":"Agartala Urban","North Tripura":"North Tripura","South Tripura":"South Tripura","Dhalai":"Dhalai"};if(m[dn]){setSelDist(m[dn]);setView("profiles")}}}/>)}
            {[["West Tripura",80,230],["North Tripura",310,130],["South Tripura",140,400],["Dhalai",240,250]].map(([n,x,y])=><text key={n} x={x} y={y} fill="#FFF" fontSize={hovDist===n?12:10} fontWeight={hovDist===n?700:400} textAnchor="middle" style={{pointerEvents:"none"}}>{n}</text>)}
            <path d={BONGAIGAON} stroke={C.orange} strokeWidth={3} strokeDasharray="8 4" fill="none"/>
            <text x={392} y={22} fill={C.orange} fontSize={8} fontWeight={700}>From Bongaigaon</text>
            <text x={392} y={32} fill={C.orange} fontSize={7}>NER + NTPC 100MW</text>
            <path d={BACKBONE} stroke={C.blue} strokeWidth={2.5} fill="none" strokeLinecap="round"/>
            <path d={BD_EXPORT} stroke={C.pink} strokeWidth={2.5} fill="none" markerEnd="url(#arr)"/>
            <rect x={-28} y={335} width={50} height={28} rx={4} fill="#2C1530" stroke={C.pink} strokeWidth={1}/>
            <text x={-3} y={348} fill={C.pink} fontSize={8} fontWeight={700} textAnchor="middle">Comilla</text>
            <text x={-3} y={358} fill={C.pink} fontSize={7} textAnchor="middle">(Bangladesh)</text>
            <text x={10} y={300} fill={C.pink} fontSize={8} fontWeight={700}>Export: 106 MW</text>
            {SUBS.map(s=><g key={s.n}><circle cx={s.x} cy={s.y} r={5} fill={C.navy} stroke="#BDC3C7" strokeWidth={1.5}/><text x={s.x+8} y={s.y+3} fill="#BDC3C7" fontSize={7}>{s.n}</text></g>)}
            {PLANTS.map(p=><g key={p.n} style={{cursor:"pointer"}} onMouseEnter={()=>setHovPlant(p.n)} onMouseLeave={()=>setHovPlant(null)} onClick={()=>setHovPlant(hovPlant===p.n?null:p.n)}>
              <circle cx={p.x} cy={p.y} r={hovPlant===p.n?10:Math.max(5,p.cap/100)} fill={p.c} opacity={hovPlant===p.n?1:0.8} stroke={hovPlant===p.n?"#FFF":"none"} strokeWidth={2} filter={hovPlant===p.n?"url(#glow)":undefined} style={{transition:"all 0.2s"}}/>
              <text x={p.x+12} y={p.y-4} fill={p.c} fontSize={8} fontWeight={700}>{p.n}</text>
              <text x={p.x+12} y={p.y+6} fill={p.c} fontSize={7} opacity={0.8}>{p.cap} MW</text>
              {hovPlant===p.n&&<g><rect x={p.x+10} y={p.y+12} width={140} height={50} rx={4} fill={C.darkPanel} stroke={p.c} strokeWidth={1}/><text x={p.x+16} y={p.y+26} fill="#FFF" fontSize={9} fontWeight={700}>{p.n} — {p.cap} MW</text><text x={p.x+16} y={p.y+38} fill="#BDC3C7" fontSize={8}>Type: {p.t}</text><text x={p.x+16} y={p.y+50} fill={p.c} fontSize={8}>{p.note}</text></g>}
            </g>)}
            {/* Weather overlay */}
            {showWeather&&WEATHER.map(w=><g key={w.n} style={{cursor:"pointer"}} onMouseEnter={()=>setHovWeather(w.n)} onMouseLeave={()=>setHovWeather(null)}>
              <circle cx={w.x} cy={w.y-20} r={18} fill="rgba(52,152,219,0.15)" stroke={C.blue} strokeWidth={0.5} strokeDasharray="2 2"/>
              <text x={w.x} y={w.y-28} fill="#FFF" fontSize={11} fontWeight={800} textAnchor="middle">{w.temp}°</text>
              <text x={w.x} y={w.y-17} fill={w.rain>40?C.blue:C.grey} fontSize={7} textAnchor="middle">{w.rain}% rain</text>
              {hovWeather===w.n&&<g><rect x={w.x-65} y={w.y-80} width={130} height={55} rx={6} fill={C.darkPanel} stroke={C.blue} strokeWidth={1} opacity={0.95}/>
                <text x={w.x} y={w.y-65} fill="#FFF" fontSize={9} fontWeight={700} textAnchor="middle">{w.n} — {w.cond}</text>
                <text x={w.x} y={w.y-53} fill={C.orange} fontSize={8} textAnchor="middle">Now {w.temp}°C | High {w.hi}°C | Rain {w.rain}%</text>
                <text x={w.x-55} y={w.y-40} fill={C.blue} fontSize={7}>3-Day: {w.fc.map(f=>`${f.d} ${f.hi}° ${f.r}%☔`).join("  ")}</text>
              </g>}
            </g>)}
            <g transform="translate(5,10)"><text x={0} y={0} fill="#FFF" fontSize={9} fontWeight={700}>LEGEND</text><line x1={0} y1={10} x2={20} y2={10} stroke={C.orange} strokeWidth={2.5} strokeDasharray="6 3"/><text x={24} y={14} fill="#BDC3C7" fontSize={7}>NER import</text><line x1={0} y1={22} x2={20} y2={22} stroke={C.blue} strokeWidth={2.5}/><text x={24} y={26} fill="#BDC3C7" fontSize={7}>132 kV backbone</text><line x1={0} y1={34} x2={20} y2={34} stroke={C.pink} strokeWidth={2.5}/><text x={24} y={38} fill="#BDC3C7" fontSize={7}>BD export</text><circle cx={6} cy={48} r={4} fill={C.orange}/><text x={24} y={51} fill="#BDC3C7" fontSize={7}>Gas plant</text><circle cx={6} cy={60} r={4} fill={C.red}/><text x={24} y={63} fill="#BDC3C7" fontSize={7}>IPP</text><circle cx={6} cy={72} r={4} fill={C.blue}/><text x={24} y={75} fill="#BDC3C7" fontSize={7}>Hydro</text>{showWeather&&<><circle cx={6} cy={84} r={4} fill="rgba(52,152,219,0.3)" stroke={C.blue} strokeWidth={0.5}/><text x={24} y={87} fill={C.blue} fontSize={7}>Live weather</text></>}</g>
          </svg>
        </div>
        <div style={{padding:12,background:C.darkPanel,borderRadius:8}}>
          <div style={{fontSize:13,fontWeight:700,color:C.teal,marginBottom:12}}>Infrastructure Summary</div>
          <div style={{fontSize:11,color:C.teal,fontWeight:700,marginBottom:6}}>Generation Assets</div>
          {PLANTS.map(p=><div key={p.n} style={{padding:"6px 0",borderBottom:"1px solid rgba(255,255,255,0.04)",cursor:"pointer",background:hovPlant===p.n?"rgba(0,212,170,0.06)":"transparent"}} onMouseEnter={()=>setHovPlant(p.n)} onMouseLeave={()=>setHovPlant(null)}>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,color:p.c,fontWeight:700}}>{p.n}</span><span style={{fontSize:11,color:"#FFF"}}>{p.cap} MW</span></div>
            <div style={{fontSize:9,color:"#7F8C8D"}}>{p.t} | {p.note}</div>
          </div>)}
          <div style={{marginTop:12,fontSize:11,color:C.blue,fontWeight:700,marginBottom:6}}>Transmission</div>
          {[{l:"Bongaigaon Corridor",v:"NER + NTPC 100 MW",c:C.orange},{l:"132 kV Backbone",v:"Mission Tilla → Monarchak",c:C.blue},{l:"BD Export",v:"2×53 MW Surjamaninagar-Comilla",c:C.pink},{l:"HVDC (planned)",v:"500 MW to Comilla",c:C.purple}].map((item,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"1px solid rgba(255,255,255,0.03)"}}><span style={{fontSize:10,color:item.c}}>{item.l}</span><span style={{fontSize:9,color:"#BDC3C7"}}>{item.v}</span></div>)}
          <div style={{marginTop:12,fontSize:11,color:C.green,fontWeight:700,marginBottom:6}}>Key Stats</div>
          {[{l:"Own Gen Effective",v:"184 MW"},{l:"OTPC Allocation",v:"196 MW @ ₹3.55"},{l:"Central Sector",v:"482 MW"},{l:"BD Export",v:"106 MW (1,073 MU/yr)"},{l:"Solar Rooftop",v:"12 MW → 150 MW"}].map((item,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"3px 0"}}><span style={{fontSize:10,color:"#BDC3C7"}}>{item.l}</span><span style={{fontSize:10,fontWeight:700,color:C.teal}}>{item.v}</span></div>)}
          <div style={{marginTop:10,padding:6,background:"rgba(0,212,170,0.06)",borderRadius:4,border:`1px solid ${C.teal}22`}}>
            <div style={{fontSize:9,color:C.teal}}>Click plants for details. Click districts to view load profiles. Toggle weather overlay.</div>
          </div>
          {showWeather&&<div style={{marginTop:12}}>
            <div style={{fontSize:11,color:C.blue,fontWeight:700,marginBottom:6}}>Live Weather (24 Jun 2026)</div>
            {WEATHER.map(w=><div key={w.n} style={{padding:"5px 0",borderBottom:"1px solid rgba(255,255,255,0.03)",cursor:"pointer",background:hovWeather===w.n?"rgba(52,152,219,0.08)":"transparent"}} onMouseEnter={()=>setHovWeather(w.n)} onMouseLeave={()=>setHovWeather(null)}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:10,color:"#FFF",fontWeight:700}}>{w.n}</span>
                <span style={{fontSize:12,fontWeight:800,color:C.orange}}>{w.temp}°C</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:"#7F8C8D"}}>
                <span>{w.cond}</span>
                <span>High {w.hi}°C | Rain {w.rain}%</span>
              </div>
              <div style={{display:"flex",gap:8,marginTop:2}}>
                {w.fc.map((f,i)=><span key={i} style={{fontSize:8,color:f.r>50?C.blue:"#7F8C8D"}}>{f.d}: {f.hi}° {f.r>50?"☔":"☁"}</span>)}
              </div>
            </div>)}
            <div style={{marginTop:6,padding:4,background:"rgba(52,152,219,0.06)",borderRadius:4,border:`1px solid ${C.blue}22`}}>
              <div style={{fontSize:8,color:C.blue}}>Monsoon season active — cloud cover affects solar gen forecast. Rain probability impacts evening ramp prediction. P-OPT integrates IMD + Windy + Solcast multi-source weather feeds.</div>
            </div>
          </div>}
        </div>
      </div>}
    </div>

    <div style={{padding:"8px 20px 16px",borderTop:"1px solid rgba(255,255,255,0.05)"}}>
      <p style={{fontSize:10,color:"#5D6D7E",margin:0,textAlign:"center"}}>EMA Solutions Pvt. Ltd. | P-OPT™ Tripura Load Monitor, Forecast & District Analysis | Data: NERLDC/SLDC 96-block + TERC FY 2026-27 + AMI + Weather</p>
    </div>
  </div>;
}
