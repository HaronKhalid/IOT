/* Scenario content (data only). The UI lives in scenarios.js.
   "chapter" = topic number: 1 Introduction and fundamentals, 2 Characteristics and components, 3 Frameworks and IoT devices,
   4 IoT architecture (3, 4, 5 layers), 5 Computing models and SaaS, 6 Networking,
   finals: 7 Data processing models, 8 Cloud/fog/edge, 9 MQTT and CoAP, 10 Preprocessing and storage.
   Question types: single, multi (select all, partial credit), match (classify items), number, written (self-assessed).
   All situations are invented examples that apply the concepts in the notes. */
const qSingle=(prompt,options,a,explain)=>({type:"single",prompt,options,answer:[a],explain,marks:1});
const qMulti=(prompt,options,a,explain)=>({type:"multi",prompt,options,answer:a,explain,marks:2});
const qMatch=(prompt,categories,items,explain)=>({type:"match",prompt,categories,items:items.map(([t,a])=>({t,a})),explain,marks:items.length});
const qNum=(prompt,answer,tol,explain)=>({type:"number",prompt,answer,tol,explain,marks:1});
const qWritten=(prompt,model)=>({type:"written",prompt,model,marks:0});
const sol=(problem,concepts,apply,recs,just,mistakes)=>({problem,concepts,apply,recs,just,mistakes});

const SCENARIOS=[
/* ============ TOPIC 1: Introduction and fundamentals ============ */
{id:"c1-smartwatch",title:"The smart watch on Ayesha's wrist",chapter:1,category:"identify",difficulty:"easy",minutes:5,
 tags:["iot-def","applications"],related:["c1-1","c1-5"],
 description:"Ayesha's smart watch measures her heart rate and steps all day and sends the numbers to her phone. If her heart rate goes very high, the phone shows an alert and can message her doctor.",
 hint:"Which parts sense, which part shares data, and which part acts?",
 questions:[
  qSingle("Which description best fits this watch?",["An IoT device: it senses, shares data and triggers alerts","A device that works only offline","A device with no sensors","A cloud server"],0,"IoT devices combine sensors, connectivity and software to collect and share data and trigger actions."),
  qSingle("Which application area is this?",["Healthcare IoT","Smart agriculture","Smart city traffic","Industrial machines"],0,"Heart-rate monitoring with doctor alerts is a healthcare IoT use."),
  qMulti("Select ALL true statements.",["The watch contains sensors","It connects to the phone through a network (Bluetooth)","It can send an alert without human help","It works the same without any connection"],[0,1,2],"A wearable senses, connects and can act automatically; without connectivity it could not share data.")],
 solution:sol(["A wearable that senses health data and shares it."],["IoT definition; healthcare application."],["Sensor → network → phone → alert."],["Use wearables for monitoring and early alerts."],"IoT objects sense, communicate and may act automatically.",["Thinking IoT needs a big machine; even a watch is IoT."])},

{id:"c1-ac-flow",title:"The AC that cools by itself",chapter:1,category:"apply",difficulty:"easy",minutes:6,
 tags:["iot-flow"],related:["c1-2"],
 description:"Hamza's smart AC checks room temperature. At 38°C it sends the reading over Wi-Fi to a small controller, which compares it with the limit of 30°C. Because it is too hot, the controller switches the cooling on.",
 hint:"Remember the four steps: Sense, Connect, Process, Act.",
 questions:[
  qMatch("Which step of the IoT cycle is each event?",["Sense","Connect","Process","Act"],[["Temperature sensor reads 38°C",0],["Reading is sent over Wi-Fi",1],["Controller compares 38°C with the 30°C limit",2],["Cooling is switched on",3]],"Sense measures, Connect transfers, Process decides, Act performs the action."),
  qSingle("What is the actuator in this system?",["The cooling unit that switches on","The temperature sensor","The Wi-Fi network","The 30°C limit"],0,"The actuator performs the physical action: the cooling."),
  qSingle("What would happen if Wi-Fi failed and the decision was made in the cloud?",["The reading would not arrive, so cooling would not switch on","Cooling would switch on faster","Nothing could ever be sensed","The sensor would become an actuator"],0,"Connectivity links the steps: no network, no data, no decision, no action.")],
 solution:sol(["An AC reacts to a hot room."],["Sense → Connect → Process → Act."],["38°C > 30°C, so act."],["Check the network if actions stop."],"Every IoT system follows the same four steps.",["Calling the sensor the actuator."])},

{id:"c1-data-info-action",title:"Data, information or action?",chapter:1,category:"identify",difficulty:"easy",minutes:5,
 tags:["fundamentals"],related:["c1-3"],
 description:"A smart tank sensor reports: ‘Water level = 15%’. The system understands: ‘The tank is almost empty.’ It then starts the pump.",
 hint:"Raw number, meaning, response.",
 questions:[
  qMatch("Classify each item.",["Data","Information","Action"],[["Water level = 15%",0],["The tank is almost empty",1],["Start the pump",2]],"Data is a raw measurement, information is data in context, action is the response."),
  qSingle("Giving the tank sensor its own unique ID is called:",["Identification","Actuation","Encryption","Routing"],0,"Identification gives each object a unique identity so it can be recognised separately."),
  qSingle("Starting the pump is an example of:",["Actuation","Sensing","Identification","Storage"],0,"Actuation produces a physical effect.")],
 solution:sol(["Tank level system."],["Data → information → action; identification; actuation."],["15% → almost empty → pump on."],["Add alerts for the user."],"Data becomes useful only after it is interpreted.",["Confusing data with information."])},

{id:"c1-gateway-factory",title:"The vibration sensor on the factory motor",chapter:1,category:"apply",difficulty:"medium",minutes:8,
 tags:["ecosystem","applications"],related:["c1-3","c1-4"],
 description:"A vibration sensor is attached to a factory motor. A small device on the shelf collects readings from many such sensors and forwards them to a cloud platform. The cloud analyses trends, and a dashboard alerts the maintenance team if a motor may fail.",
 hint:"Follow the chain: sensor → gateway → cloud → app.",
 questions:[
  qMatch("Which part of the ecosystem is each?",["Sensor / device","Gateway","Cloud platform","Application"],[["Vibration sensor on the motor",0],["Shelf device that collects and forwards readings",1],["Trend analysis in remote servers",2],["Dashboard alerting the maintenance team",3]],"Data travels sensor → gateway → cloud → application."),
  qSingle("This use is called:",["Predictive maintenance","Face unlock","Online shopping","Video streaming"],0,"Warning before failure reduces downtime."),
  qSingle("Why use a gateway here?",["It connects many local sensors to the wider network and can filter data","It replaces the motor","It measures vibration","It only prints reports"],0,"A gateway connects local devices to other networks, translates protocols and filters data.")],
 solution:sol(["Warn before a motor breaks."],["Ecosystem: device, gateway, cloud, application."],["Sensor feeds gateway; cloud analyses; dashboard alerts."],["Act on alerts before failure."],"Each part has one job; together they form the system.",["Skipping the gateway role."])},

{id:"c1-pros-cons",title:"Should the school go smart?",chapter:1,category:"choose",difficulty:"medium",minutes:7,
 tags:["pros-cons"],related:["c1-6"],
 description:"A school plans smart lights, smart locks and energy meters. The principal asks for a short list of benefits and risks before approving.",
 hint:"Benefits: automation, monitoring, better decisions. Risks: security, privacy, network dependence.",
 questions:[
  qMatch("Advantage or challenge of IoT?",["Advantage","Challenge"],[["Lights switch off automatically",0],["Hackers may access cameras with default passwords",1],["Energy use can be monitored remotely",0],["Service stops when the internet is down",1],["Staff can lock doors from a phone",0],["Different brands may not work together",1]],"Automation and remote monitoring are advantages; security, network dependence and compatibility are challenges."),
  qSingle("Which action best reduces the biggest security risk?",["Change default passwords and update firmware","Buy more lights","Turn off all Wi-Fi forever","Hide the devices"],0,"Strong credentials and updates reduce attack risk."),
  qWritten("Write four advantages and four challenges of IoT for the school.","Advantages: automation, remote monitoring, better decisions from data, energy saving, predictive maintenance. Challenges: security weaknesses, privacy of collected data, network or internet failure, large data volumes, compatibility between brands, battery management.")],
 solution:sol(["Decide whether IoT is worth it."],["Advantages and challenges."],["List benefits and risks."],["Secure devices, plan for outages."],"IoT brings value but must be managed.",["Ignoring security."])},

/* ============ TOPIC 2: Characteristics and components ============ */
{id:"c2-smart-meter",title:"The smart meter in Bilal's house",chapter:2,category:"identify",difficulty:"medium",minutes:8,
 tags:["characteristics"],related:["c2-1"],
 description:"A smart meter sends electricity readings to the utility company every hour. Bilal can watch his usage live on his phone. The meter flags unusual use, and a monthly report shows when he uses most power. Thousands of meters across the city work on the same system, and only the utility and Bilal can access his data.",
 hint:"Match each sentence to one characteristic.",
 questions:[
  qMatch("Which characteristic is shown?",["Connectivity","Real-time monitoring","Intelligence","Scalability","Security"],[["Sends readings to the utility company",0],["Bilal watches usage live on the phone",1],["Flags unusual electricity use",2],["Thousands of meters on one system",3],["Only authorised people can see the data",4]],"Each sentence shows one IoT characteristic."),
  qSingle("A month of electricity data is analysed to find the peak-usage times. This is:",["Data analysis","Actuation","Identification","Encryption"],0,"Data analysis finds patterns or useful information in processed data."),
  qMulti("Select ALL characteristics of IoT.",["Connectivity","Sensing","Automation","Needs a human for every action"],[0,1,2],"IoT works with little human involvement.")],
 solution:sol(["Match behaviours to characteristics."],["Connectivity, monitoring, intelligence, scalability, security."],["One sentence, one characteristic."],["Memorise the main 8."],"Characteristics are what make a system IoT.",["Mixing scalability with connectivity."])},

{id:"c2-parking-city",title:"One thousand parking sensors",chapter:2,category:"apply",difficulty:"medium",minutes:7,
 tags:["characteristics","components"],related:["c2-1","c2-2"],
 description:"A city installs 1,000 parking sensors from three different companies. All send data to one platform. The sensors run for years on small batteries and sleep between readings. Drivers see free spaces on a phone app.",
 hint:"Many devices, different makers, little power.",
 questions:[
  qSingle("The system supports 1,000 devices and can add more. This characteristic is:",["Scalability","Intelligence","Privacy","Latency"],0,"Scalability is the ability to support many more devices."),
  qSingle("Sensors from three companies working together shows:",["Interoperability / heterogeneity","Automation","Actuation","Encryption"],0,"Different vendors' devices working together."),
  qSingle("Sleeping between readings to save battery shows:",["Energy awareness","Scalability","Intelligence","Authentication"],0,"Many IoT devices are designed to use little power."),
  qSingle("Which component is the phone app?",["Application / user interface","Actuator","Gateway","Power source"],0,"The app is where users see data.")],
 solution:sol(["A large mixed-vendor sensor network."],["Scalability, interoperability, energy awareness; components."],["Link each fact to a characteristic."],["Choose low-power networks for battery devices."],"The characteristics explain why the design works.",["Calling interoperability 'security'."])},

{id:"c2-sensor-actuator",title:"Sensor or actuator?",chapter:2,category:"identify",difficulty:"easy",minutes:5,
 tags:["sensor-actuator","components"],related:["c2-3","c2-2"],
 description:"Sara builds an automatic fan: a temperature sensor feeds a controller. When the temperature passes the limit, the controller starts a fan motor. A buzzer also sounds if the fan fails.",
 hint:"Sensor = input, actuator = output.",
 questions:[
  qMatch("Sensor (input) or actuator (output)?",["Sensor","Actuator"],[["Temperature sensor",0],["Fan motor",1],["Buzzer",1],["Smoke detector",0],["Water pump",1],["GPS receiver",0]],"A sensor measures; an actuator acts."),
  qSingle("Which component is the 'brain' that compares the reading with the limit?",["Microcontroller","Fan motor","Buzzer","Power cable"],0,"The microcontroller processes sensor data and controls actuators."),
  qSingle("Which sentence is correct?",["Sensor senses, actuator acts","Sensor acts, actuator senses","Both only store data","Neither needs power"],0,"Memory trick: Sensor senses, actuator acts.")],
 solution:sol(["Separate inputs and outputs."],["Sensor, actuator, microcontroller."],["Measure → decide → act."],["Label each part by role."],"Inputs and outputs have different jobs.",["Mixing up input and output."])},

{id:"c2-brain-choice",title:"Which brain for which gadget?",chapter:2,category:"choose",difficulty:"medium",minutes:8,
 tags:["brain","boards"],related:["c2-4","c3-4"],
 description:"Three projects: (A) a tiny soil sensor with one job that must run on a battery for months; (B) a home gateway that runs Linux, stores data and handles a camera; (C) a Wi-Fi room monitor that must be cheap.",
 hint:"Microcontroller = one task, low power. Single-board computer = full OS.",
 questions:[
  qMatch("Best brain for each project?",["Microcontroller (e.g. ESP32 / Arduino)","Single-board computer (e.g. Raspberry Pi)"],[["A: tiny battery soil sensor",0],["B: Linux gateway with a camera",1],["C: cheap Wi-Fi room monitor",0]],"Small single-task low-power jobs suit microcontrollers; OS and cameras suit a single-board computer."),
  qSingle("Which board has built-in Wi-Fi and Bluetooth on many variants?",["ESP32","Basic Arduino Uno","A battery","A relay"],0,"ESP32 includes wireless on many variants."),
  qSingle("An embedded system is best described as:",["A computer inside a device for one dedicated job","A giant cloud server","A web browser","A network cable"],0,"For example a washing-machine controller or a smart sensor.")],
 solution:sol(["Match the brain to the job."],["Microcontroller vs single-board computer."],["Task size, power and OS needs."],["Pick the simplest board that works."],"Use the smallest brain that does the job.",["Using a Raspberry Pi for a tiny battery sensor."])},

{id:"c2-peas-drone",title:"PEAS for a delivery drone",chapter:2,category:"apply",difficulty:"hard",minutes:10,
 tags:["peas"],related:["c2-5"],
 description:"A company designs a delivery drone. It must deliver parcels safely and on time, obey flight rules and keep batteries healthy. It flies through weather, buildings, birds and no-fly zones. It moves with propellers, a gripper and lights. It sees with cameras, GPS, a barometer and obstacle radar.",
 hint:"P = how success is judged. E = where it works. A = what it moves. S = what it observes.",
 questions:[
  qMatch("Place each item in PEAS.",["Performance","Environment","Actuators","Sensors"],[["Safe, on-time delivery and legal compliance",0],["Weather, buildings, birds, no-fly zones",1],["Propellers, gripper, lights",2],["Cameras, GPS, barometer, obstacle radar",3]],"PEAS = Performance, Environment, Actuators, Sensors."),
  qSingle("For a self-driving car, PEAS 'Environment' would be:",["Roads, traffic, weather, signals","Steering and brakes","Cameras and radar","Safety and speed"],0,"Environment is where the agent works."),
  qSingle("PEAS stands for:",["Performance, Environment, Actuators, Sensors","Power, Energy, Access, Security","Protocol, Edge, App, Server","Processing, Encryption, Authentication, Storage"],0,"A four-part description of an intelligent agent.")],
 solution:sol(["Describe an agent."],["PEAS."],["Sort facts into four boxes."],["Check each box is filled."],"PEAS gives a complete picture of an agent.",["Putting sensors under actuators."])},

/* ============ TOPIC 3: Frameworks and IoT devices ============ */
{id:"c3-framework-choose",title:"Which tool for which job?",chapter:3,category:"choose",difficulty:"medium",minutes:8,
 tags:["framework","platforms"],related:["c3-1","c3-2"],
 description:"A student team needs: (A) a visual drag-and-drop way to build a dashboard with little code; (B) cloud services to connect and manage industrial devices from Amazon; (C) an open-source platform for smart-city data models.",
 hint:"Node-RED visual. AWS IoT = Amazon. FIWARE = smart cities.",
 questions:[
  qMatch("Best tool for each need?",["Node-RED","AWS IoT","FIWARE","ThingsBoard"],[["A: visual flow-based dashboard with little code",0],["B: Amazon cloud device management",1],["C: open-source smart-city data models",2],["D: open-source device management and dashboards for smart buildings",3]],"Match platforms to their main purpose."),
  qSingle("An IoT framework is:",["A set of tools, rules and services for building and managing IoT systems","A type of sensor","A kind of Wi-Fi","A city map"],0,"It helps developers avoid building every part from zero."),
  qSingle("Which statement is correct?",["Architecture shows how parts are organised; a framework gives tools to build the system","They are the same thing","A framework only means hardware","Architecture only means software"],0,"The two ideas are different.")],
 solution:sol(["Pick the right platform."],["Frameworks and platforms."],["Match each need to a purpose."],["Prefer ready-made tools."],"Frameworks save development time.",["Confusing framework with architecture."])},

{id:"c3-device-types",title:"Sort the devices",chapter:3,category:"identify",difficulty:"easy",minutes:5,
 tags:["device-types"],related:["c3-3"],
 description:"A shop sells many connected gadgets: a fitness band, a smart bulb, a machine-vibration sensor, an air-quality sensor and a GPS truck tracker.",
 hint:"Wearable, home, industrial, environmental, transport.",
 questions:[
  qMatch("Which type of IoT device?",["Wearable","Home","Industrial","Environmental","Transport"],[["Fitness band",0],["Smart bulb",1],["Machine-vibration sensor",2],["Air-quality sensor",3],["GPS truck tracker",4]],"Five common device types."),
  qSingle("A device that only measures and reports, never acts, is:",["Sensor-only","A smart AC","An actuator","A gateway"],0,"Not all devices do everything."),
  qSingle("A smart AC senses, communicates, processes and acts. It is:",["A smart device doing all four functions","Only an actuator","Only a sensor","A protocol"],0,"Some devices perform all four functions.")],
 solution:sol(["Group devices."],["Device types."],["Where is the device used?"],["Learn one example per type."],"Types are defined by where the device is used.",["Calling a GPS tracker a wearable."])},

{id:"c3-board-pick",title:"Pick the right board",chapter:3,category:"choose",difficulty:"medium",minutes:8,
 tags:["boards","mini-project"],related:["c3-4"],
 description:"Four students: Ali wants a Wi-Fi temperature monitor (DHT11) that is cheap and low power. Bushra wants to learn the very basics of programming with a small educational board. Chand wants a camera gateway that runs Python and an operating system. Dania wants simple sensor control for a beginner project.",
 hint:"ESP32 = Wi-Fi + Bluetooth. micro:bit = education. Raspberry Pi = OS. Arduino = beginner control.",
 questions:[
  qMatch("Best board for each student?",["ESP32","micro:bit","Raspberry Pi","Arduino"],[["Ali: Wi-Fi temperature monitor",0],["Bushra: learn basic programming",1],["Chand: camera gateway with Python and an OS",2],["Dania: simple beginner sensor control",3]],"Choose by connectivity, power and processing needs."),
  qSingle("The DHT11 measures:",["Temperature and humidity","Heart rate","Location","Water level"],0,"DHT11 is a temperature and humidity sensor."),
  qSingle("Which board runs a full operating system?",["Raspberry Pi","ESP32","micro:bit","Arduino Uno"],0,"It is a single-board computer.")],
 solution:sol(["Choose boards."],["Arduino, ESP32, Raspberry Pi, micro:bit."],["Match need to board."],["Start simple."],"Each board suits a different job.",["Using a Pi where an ESP32 is enough."])},

{id:"c3-mini-project",title:"The DHT11 and ESP32 room monitor",chapter:3,category:"interpret",difficulty:"medium",minutes:10,
 tags:["mini-project","four-layer"],related:["c3-5","c4-2"],
 description:"A DHT11 sensor connected to an ESP32 reads the room temperature every 10 seconds. The ESP32 joins home Wi-Fi and sends each reading by MQTT to a Mosquitto broker. AWS IoT Core stores it and sends an alert if the temperature goes above 35°C. A Node-RED dashboard shows a live graph.",
 hint:"Device, network, processing, application.",
 questions:[
  qMatch("Which layer is each part?",["Device","Network","Processing","Application"],[["DHT11 + ESP32 reading",0],["Wi-Fi + MQTT to the broker",1],["AWS IoT Core stores and checks the 35°C rule",2],["Node-RED dashboard and phone alert",3]],"The project follows the four-layer model."),
  qNum("How many readings does the ESP32 send in one minute (one reading every 10 seconds)?",6,0,"60 seconds ÷ 10 seconds = 6 readings."),
  qNum("How many readings in one hour?",360,0,"6 per minute × 60 minutes = 360."),
  qSingle("At 36°C the system will:",["Trigger the alert","Stay silent","Turn off the sensor","Switch to Bluetooth"],0,"36°C is above the 35°C limit.")],
 solution:sol(["Understand an end-to-end project."],["Four-layer architecture; MQTT; rules."],["Map each part to a layer; do the arithmetic."],["Trace data end to end."],"A real example makes layers concrete.",["Putting the dashboard in the processing layer."])},

/* ============ TOPIC 4: Architecture ============ */
{id:"c4-three-layer-home",title:"Smart home in three layers",chapter:4,category:"identify",difficulty:"easy",minutes:6,
 tags:["three-layer"],related:["c4-1"],
 description:"In a smart home, a temperature sensor measures the room. The reading travels over Wi-Fi. A phone app shows the temperature and lets the owner switch the fan on.",
 hint:"Collect, transfer, use.",
 questions:[
  qMatch("Which layer of the 3-layer model?",["Perception","Network","Application"],[["Temperature sensor",0],["Wi-Fi link",1],["Phone app",2],["Camera",0],["5G cellular",1],["Smart-home dashboard",2]],"Perception collects, network transfers, application uses."),
  qSingle("Data moves ___ and commands move ___ through the layers.",["up; down","down; up","sideways; sideways","nowhere; nowhere"],0,"Readings go up to the user; commands go down to the actuator."),
  qSingle("The three layers are:",["Perception, Network, Application","Device, Cloud, Business","Input, Process, Output","Sensor, Router, Printer"],0,"Collect, transfer, use.")],
 solution:sol(["Layer the smart home."],["Three-layer model."],["Sensor → Wi-Fi → app."],["Memorise collect, transfer, use."],"Three layers give a simple overview.",["Putting Wi-Fi in perception."])},

{id:"c4-four-layer-health",title:"A patient's pulse in four layers",chapter:4,category:"apply",difficulty:"medium",minutes:8,
 tags:["four-layer"],related:["c4-2"],
 description:"A wearable measures a patient's pulse. It sends readings to a phone. A platform stores the readings and compares them with the doctor's limits. A dashboard shows the readings and can notify an authorised caregiver.",
 hint:"Perception, Network, Processing, Application.",
 questions:[
  qMatch("Place each in the four-layer model.",["Perception","Network / Transport","Processing / Middleware","Application"],[["Wearable pulse sensor",0],["Bluetooth to the phone",1],["Platform stores and checks limits",2],["Caregiver dashboard",3]],"The four-layer model separates processing."),
  qSingle("What does the four-layer model add compared with three layers?",["A separate processing layer","A business layer","A hardware layer","Nothing"],0,"Processing/middleware is its own layer."),
  qSingle("AWS IoT Core and ThingsBoard fit in the:",["Processing layer","Perception layer","Network layer","Application layer"],0,"They receive, store and process messages and run rules.")],
 solution:sol(["Layer a health monitor."],["Four-layer model."],["Four steps, four layers."],["Check where data is stored."],"Processing is separate in the 4-layer model.",["Putting storage in the network layer."])},

{id:"c4-five-layer-business",title:"Who decides how the data is used?",chapter:4,category:"apply",difficulty:"medium",minutes:8,
 tags:["five-layer"],related:["c4-3"],
 description:"A smart-city project has sensors, wireless links, a cloud database and a public app. The mayor's office decides how citizens' data may be used, who may see it, and how privacy and security are protected.",
 hint:"Which layer manages the whole system and sets policy?",
 questions:[
  qSingle("The mayor's office decisions belong to the:",["Business layer","Perception layer","Transport layer","Application layer"],0,"The business layer manages the IoT system, privacy, security and data use."),
  qMatch("Place each part in the five-layer model.",["Perception","Transport","Processing","Application","Business"],[["Parking sensors",0],["Wi-Fi / 5G / NFC",1],["Cloud database",2],["Public smart-city app",3],["Rules on data use and privacy",4]],"P-T-P-A-B."),
  qSingle("Bottom to top, the 5 layers are:",["Perception, Transport, Processing, Application, Business","Business, Application, Processing, Transport, Perception","Perception, Application, Transport, Business, Processing","Transport, Perception, Processing, Business, Application"],0,"Memory trick: P-T-P-A-B.")],
 solution:sol(["Find where policy sits."],["Five-layer model."],["Business sits on top."],["Include privacy rules."],"The business layer governs the whole system.",["Putting policy in the application layer."])},

{id:"c4-compare-models",title:"3, 4 or 5 layers?",chapter:4,category:"choose",difficulty:"medium",minutes:8,
 tags:["layer-compare"],related:["c4-4"],
 description:"A lecturer asks the class to pick the best model for different needs.",
 hint:"Processing separate → 4. Business on top → 5. Basics → 3.",
 questions:[
  qMatch("Which model fits?",["3-layer","4-layer","5-layer"],[["Explain the very basics to beginners",0],["Show where data is stored and analysed separately",1],["Include business plans, privacy and policy",2]],"More layers give more detail."),
  qSingle("The three-TIER model (best for real projects) is:",["Device, Gateway, Cloud","Perception, Network, Application","Sensor, Router, Printer","Input, Output, Storage"],0,"It suits projects that need local processing and central storage."),
  qSingle("Which is true?",["The 4-layer model separates processing; it does not mean exactly four physical devices","Every real product has exactly four servers","The 3-layer model has a business layer","The 5-layer model has no perception layer"],0,"Layers are logical, not physical boxes.")],
 solution:sol(["Choose a model."],["3, 4, 5-layer; three-tier."],["Match need to model."],["Follow your lecturer's names."],"The right model depends on the detail you need.",["Thinking layers equal physical devices."])},

{id:"c4-farm-trace",title:"Trace the smart farm",chapter:4,category:"integrated",difficulty:"hard",minutes:12,
 tags:["trace","three-layer","four-layer"],related:["c4-5","c4-2"],
 description:"A farm uses a soil sensor to measure moisture. The sensor sends readings to a local gateway. A platform checks the readings and a water pump starts when the soil becomes too dry. The farm covers many kilometres and sensors run on batteries.",
 hint:"Trace the reading from the soil to the pump and name each layer.",
 questions:[
  qSingle("Which part is the sensor?",["Soil-moisture sensor","Water pump","Gateway","Platform"],0,"It measures the physical condition."),
  qSingle("Which layer collects the moisture reading?",["Perception layer","Network layer","Processing layer","Application layer"],0,"Perception collects data."),
  qSingle("Where is the decision made (is the soil too dry)?",["Processing layer","Perception layer","Network layer","The pump"],0,"The platform checks the reading."),
  qSingle("What is the actuator?",["Water pump","Soil sensor","Gateway","Dashboard"],0,"It performs the physical action."),
  qSingle("A suitable network for this large battery farm is:",["LoRaWAN","Ethernet","Bluetooth Classic","Wired fibre to every plant"],0,"Long range and low power."),
  qWritten("Explain the data path from the soil to the pump, naming each layer.","The soil sensor measures moisture (perception layer). The reading goes over a wireless link such as LoRaWAN to the gateway (network layer). The platform stores it and checks it against a limit (processing layer). If it is too dry, a command goes back down and the pump (actuator) starts; the farmer sees an alert in the app (application layer).")],
 solution:sol(["Follow data end to end."],["Layers; sensor, gateway, platform, actuator."],["Name each stage."],["Choose LoRaWAN for range and battery."],"Layers tell the story of one reading.",["Calling the pump a sensor."])},

{id:"c4-wrong-layer",title:"Find the layering mistake",chapter:4,category:"diagnose",difficulty:"medium",minutes:8,
 tags:["four-layer","trace"],related:["c4-2","c4-1"],
 description:"A student's report says: 'In our project, the camera is in the network layer, Wi-Fi is in the perception layer, ThingsBoard is in the application layer and the mobile app is in the processing layer.'",
 hint:"Fix each placement using the 4-layer model.",
 questions:[
  qMatch("Where do these REALLY belong?",["Perception","Network","Processing","Application"],[["Camera",0],["Wi-Fi",1],["ThingsBoard",2],["Mobile app",3]],"Cameras are perception, Wi-Fi is network, ThingsBoard is processing, the app is application."),
  qSingle("How many of the student's four placements were correct?",["None","One","Two","All four"],0,"All four were wrong."),
  qSingle("A good way to avoid this mistake:",["Ask: does it collect, transfer, process or serve the user?","Guess","Put everything in the application layer","Skip the layers"],0,"Classify by job.")],
 solution:sol(["Wrong layer placements."],["Four-layer model."],["Re-classify by job."],["Use collect/transfer/process/use."],"Each layer has one job.",["Mixing perception and network."])},

/* ============ TOPIC 5: Computing models and SaaS ============ */
{id:"c5-car-edge",title:"The car that cannot wait",chapter:5,category:"choose",difficulty:"medium",minutes:8,
 tags:["models","edge","efc-compare"],related:["c5-1","c5-3","c5-5"],
 description:"A self-driving car sees a pedestrian step onto the road. It must decide to brake within milliseconds. Meanwhile, the same car also uploads its trips each night so the company can study traffic patterns for a whole year.",
 hint:"Fast and local vs heavy and not urgent.",
 questions:[
  qMatch("Best model for each task?",["Edge","Fog","Cloud"],[["Brake for the pedestrian",0],["Study a year of traffic patterns",2],["Coordinate many cars on one city block locally",1]],"Urgent: edge. Local coordination of many devices: fog. Heavy long-term analysis: cloud."),
  qSingle("Why not use the cloud for braking?",["Higher latency and it depends on the internet","The cloud has no power","The cloud cannot store data","The cloud is free"],0,"A round trip to a distant data centre is too slow and unreliable."),
  qNum("Edge decides in 10 ms and the cloud in 120 ms. How many times faster is edge?",12,0,"120 ÷ 10 = 12 times faster.")],
 solution:sol(["Choose where to process."],["Edge, fog, cloud."],["Deadline decides."],["Combine models."],"Different jobs need different places.",["Sending urgent decisions to the cloud."])},

{id:"c5-cloud-report",title:"The city energy report",chapter:5,category:"choose",difficulty:"medium",minutes:7,
 tags:["cloud","efc-compare"],related:["c5-2","c5-5"],
 description:"A city collects electricity data from 500,000 smart meters and wants a detailed report for the whole year, with long-term storage and heavy analysis. There is no hurry.",
 hint:"Big data and long-term storage.",
 questions:[
  qSingle("Best place to process this?",["Cloud","A single meter","Edge sensor only","Mist"],0,"Cloud has unlimited storage and power, ideal for big data and history."),
  qMulti("Select ALL advantages of cloud computing.",["Unlimited storage and power","Access from anywhere","Powerful analytics","Lowest possible latency"],[0,1,2],"Cloud latency is the highest, not the lowest."),
  qSingle("A main disadvantage here is:",["Latency and internet dependence","No storage","No analytics","Cannot scale"],0,"The cloud is far away and needs the internet.")],
 solution:sol(["Heavy analysis, not urgent."],["Cloud computing."],["Use the cloud for big data."],["Plan for connectivity."],"Cloud is best when power and storage matter more than speed.",["Choosing edge for a yearly report."])},

{id:"c5-factory-fog",title:"The smart factory gateway",chapter:5,category:"apply",difficulty:"medium",minutes:8,
 tags:["fog","efc-compare"],related:["c5-4","c5-5"],
 description:"A factory has 200 machines with sensors. A local industrial server checks all readings together, reacts to problems within a second and sends only summaries to the cloud.",
 hint:"Between edge and cloud, many devices, local.",
 questions:[
  qSingle("This is:",["Fog computing","Cloud computing only","Device computing","SaaS"],0,"A local gateway/server handling many devices, forwarding only important data."),
  qMatch("Edge, fog or cloud?",["Edge","Fog","Cloud"],[["Smart sensor deciding by itself",0],["Gateway in the factory handling 200 machines",1],["Remote data centre storing years of summaries",2]],"Edge near the sensor, fog in the local network, cloud remote."),
  qSingle("Who introduced fog computing?",["Cisco","Apple","Amazon","Nokia"],0,"Cisco introduced the fog idea."),
  qSingle("Fog gives:",["More power than edge and less latency than cloud","Less power than edge and more latency than cloud","No local processing","Unlimited storage"],0,"It is the middle option.")],
 solution:sol(["Local multi-device processing."],["Fog computing."],["Gateway between edge and cloud."],["Send summaries only."],"Fog reduces cloud load and latency.",["Calling every gateway 'edge'."])},

{id:"c5-saas-dashboard",title:"A subscription dashboard",chapter:5,category:"identify",difficulty:"easy",minutes:6,
 tags:["saas"],related:["c5-6"],
 description:"A company installs temperature sensors in its cold stores. Instead of building software, it pays a monthly fee for an online dashboard that shows temperatures and sends alerts. The provider handles servers and updates.",
 hint:"Ready-to-use software, subscription, no servers to manage.",
 questions:[
  qSingle("This service model is:",["SaaS","IaaS","PaaS","Edge"],0,"Ready-to-use software delivered over the internet."),
  qMulti("Select ALL benefits of SaaS.",["Access from anywhere","Provider handles updates","No servers to manage","Full control of the provider's system"],[0,1,2],"SaaS gives less control, not full control."),
  qMulti("Select ALL examples of SaaS.",["Gmail","Google Docs","Microsoft 365","Amazon EC2"],[0,1,2],"Amazon EC2 is IaaS.")],
 solution:sol(["Use software as a service."],["SaaS."],["Subscription dashboard."],["Check privacy and cost."],"SaaS removes infrastructure work.",["Confusing SaaS with IaaS."])},

{id:"c5-paas-iaas",title:"SaaS, PaaS or IaaS?",chapter:5,category:"choose",difficulty:"medium",minutes:8,
 tags:["paas-iaas","saas"],related:["c5-7","c5-6"],
 description:"Three teams: Team A rents virtual servers and installs its own operating system. Team B writes a web app and deploys it to a platform without managing servers. Team C uses an online email service.",
 hint:"Infrastructure, platform, software.",
 questions:[
  qMatch("Which service model?",["SaaS","PaaS","IaaS"],[["Team A: rents virtual servers and controls the OS",2],["Team B: deploys an app on a managed platform",1],["Team C: uses online email",0]],"IaaS = infrastructure, PaaS = platform, SaaS = software."),
  qSingle("Which model gives the customer the most control?",["IaaS","PaaS","SaaS","All the same"],0,"IaaS users control the OS and applications."),
  qSingle("Google App Engine, Heroku and Azure App Service are:",["PaaS","IaaS","SaaS","Edge"],0,"Platforms for developers.")],
 solution:sol(["Pick the service model."],["SaaS, PaaS, IaaS."],["Match by who manages what."],["Use the memory trick I-P-S."],"The more the provider manages, the less control you have.",["Calling EC2 a platform."])},

{id:"c5-compare-table",title:"Cloud, fog or edge: the table",chapter:5,category:"integrated",difficulty:"hard",minutes:10,
 tags:["efc-compare","models"],related:["c5-5"],
 description:"A student fills a comparison table but mixes up the cells.",
 hint:"Edge = nearest, lowest latency, limited. Fog = middle. Cloud = remote, unlimited.",
 questions:[
  qMatch("Which model has this property?",["Edge","Fog","Cloud"],[["Lowest latency, limited storage",0],["Local network, medium latency",1],["Unlimited storage, highest latency",2],["Data stays local, needs little internet",0],["Pay as you go, security depends on the provider",2],["Best for local analytics",1]],"Match properties to the right computing model."),
  qSingle("Which uses the MOST internet bandwidth?",["Cloud","Edge","Fog","They are equal"],0,"Cloud receives the most data."),
  qSingle("Mist computing is processing:",["At or extremely close to the sensor","Only in a data centre","Only in the cloud","Only on paper"],0,"Often on a tiny microcontroller."),
  qWritten("Compare cloud, fog and edge in five points.","Location: cloud remote data centre, fog local network/gateway, edge near the device. Latency: cloud highest, fog medium, edge lowest. Processing power: cloud very high, fog medium, edge low. Storage: cloud unlimited, fog medium, edge limited. Best for: cloud big data and long-term storage, fog local analytics, edge real-time decisions.")],
 solution:sol(["A messed-up comparison."],["Edge, fog, cloud."],["Use the comparison table."],["Learn it by rows."],"The three models trade speed for power.",["Swapping latency of fog and edge."])},

/* ============ TOPIC 6: Networking ============ */
{id:"c6-network-size",title:"How big is the network?",chapter:6,category:"identify",difficulty:"easy",minutes:6,
 tags:["net-sizes","net-types"],related:["c6-1","c6-2"],
 description:"Five situations: a smart watch connected to a phone; cameras and plugs at home on a router; a university linking many buildings; a city-wide CCTV network; a company monitoring devices in many countries.",
 hint:"PAN < LAN < CAN < MAN < WAN.",
 questions:[
  qMatch("Which network?",["PAN","LAN","CAN","MAN","WAN"],[["Smart watch to phone",0],["Home cameras on a router",1],["University linking many buildings",2],["City-wide CCTV",3],["Devices across many countries",4]],"Match range to network type."),
  qSingle("WLAN is:",["The wireless version of LAN (Wi-Fi)","A storage network","A satellite link","A wired cable"],0,"Wireless LAN."),
  qSingle("Smallest to largest:",["PAN, LAN, MAN, WAN","WAN, MAN, LAN, PAN","LAN, WAN, PAN, MAN","MAN, PAN, WAN, LAN"],0,"The ordering PAN < LAN < MAN < WAN.")],
 solution:sol(["Size the networks."],["PAN to WAN."],["Match by range."],["Memorise the order."],"The size shows the typical range.",["Calling Wi-Fi a WAN."])},

{id:"c6-campus-vpn",title:"Special networks: SAN, VPN, LPWAN",chapter:6,category:"apply",difficulty:"medium",minutes:8,
 tags:["net-types"],related:["c6-2"],
 description:"A data centre uses a dedicated high-speed network for its servers' storage. An engineer working from home reaches factory devices through an encrypted tunnel over the public internet. A farm uses a low-power long-range network for its battery sensors.",
 hint:"Storage network, encrypted tunnel, low-power long range.",
 questions:[
  qMatch("Which network?",["SAN","VPN","LPWAN (e.g. LoRa)"],[["Dedicated high-speed network for server storage",0],["Encrypted private tunnel over a public network",1],["Low-power, long-range network for battery sensors",2]],"Each is a special-purpose network."),
  qSingle("A VPN:",["Creates an encrypted private tunnel over a public network","Stores servers' data","Is a wireless LAN","Is a satellite"],0,"Virtual Private Network."),
  qSingle("LoRa, NB-IoT and Zigbee are examples of:",["IoT special networks","SANs","MANs","Circuit switching"],0,"Designed for low power and long range.")],
 solution:sol(["Spot special networks."],["SAN, VPN, LPWAN."],["Match purpose to type."],["Learn one line each."],"Special networks solve special problems.",["Confusing SAN with LAN."])},

{id:"c6-switching",title:"Landline or internet?",chapter:6,category:"identify",difficulty:"medium",minutes:6,
 tags:["switching"],related:["c6-3"],
 description:"An old landline call reserves one path for the whole call and costs more. A video sent over the internet is split into small packets; each may take a different route, and the paths are shared.",
 hint:"Dedicated path vs packets.",
 questions:[
  qMatch("Circuit or packet switching?",["Circuit switching","Packet switching"],[["Dedicated path for the whole call",0],["Data split into small packets",1],["Each packet may take a different route",1],["Higher cost",0],["Used by TCP/IP and the internet",1],["Old landline telephone",0]],"Circuit reserves a path; packet shares paths."),
  qSingle("The internet uses:",["Packet switching","Circuit switching only","Neither","Telegraph"],0,"TCP/IP uses packet switching."),
  qSingle("Packet switching has ___ cost than circuit switching.",["lower","higher","exactly the same","unpredictable"],0,"Shared paths cost less.")],
 solution:sol(["Compare two switching methods."],["Circuit vs packet switching."],["Dedicated vs shared."],["Remember TCP/IP."],"Packet switching is cheaper and more flexible.",["Thinking the internet reserves a path."])},

{id:"c6-farm-network",title:"Choose the network",chapter:6,category:"choose",difficulty:"medium",minutes:9,
 tags:["technologies","choose-net"],related:["c6-4","c6-7"],
 description:"Four projects: (1) soil sensors across a 10 km farm, battery for years; (2) a home security camera sending HD video; (3) a fitness band talking to a phone; (4) a truck tracker that moves across the country.",
 hint:"Distance, power, data rate.",
 questions:[
  qMatch("Best technology?",["LoRaWAN","Wi-Fi","Bluetooth LE","Cellular 4G/5G / LTE-M"],[["1: soil sensors over 10 km on a battery",0],["2: home camera, HD video",1],["3: fitness band to phone",2],["4: moving truck tracker",3]],"Match distance, power and data needs."),
  qMulti("Select ALL factors for choosing an IoT network.",["Distance","Power / battery life","Data rate","The colour of the device"],[0,1,2],"Also latency, cost and coverage, security and reliability."),
  qSingle("Why not Wi-Fi for the farm sensors?",["Short range and higher power use","It cannot carry any data","It is illegal","It needs no router"],0,"Wi-Fi is not suited to many kilometres on a battery.")],
 solution:sol(["Pick networks."],["IoT communication technologies."],["Match need to technology."],["Check distance and power first."],"No single network fits everything.",["Using Wi-Fi everywhere."])},

{id:"c6-mqtt-topic",title:"Who gets the message?",chapter:6,category:"apply",difficulty:"hard",minutes:10,
 tags:["mqtt"],related:["c6-6"],
 description:"A temperature sensor publishes '29°C' to the topic building/room1/temperature on a Mosquitto broker. Subscribers: Dashboard subscribes to building/room1/temperature. Phone app subscribes to building/+/temperature. Kitchen display subscribes to building/room2/temperature. Archive subscribes to building/#.",
 hint:"+ matches one level, # matches everything below.",
 questions:[
  qMatch("Does it receive the message?",["Yes","No"],[["Dashboard: building/room1/temperature",0],["Phone app: building/+/temperature",0],["Kitchen display: building/room2/temperature",1],["Archive: building/#",0]],"Exact match, single-level wildcard and multi-level wildcard all match; room2 does not."),
  qSingle("In MQTT, the element that receives and distributes messages is the:",["Broker","Sensor","Actuator","Router"],0,"Mosquitto is an example."),
  qSingle("MQTT is:",["A lightweight publish/subscribe protocol","A battery type","A web browser","A video codec"],0,"Designed for constrained IoT devices.")],
 solution:sol(["Match topics."],["MQTT publish/subscribe, wildcards."],["Compare each filter with the topic."],["Learn + and #."],"The broker delivers only to matching subscriptions.",["Thinking devices talk directly."])},

{id:"c6-network-devices",title:"Router, switch, access point, gateway, modem",chapter:6,category:"identify",difficulty:"easy",minutes:6,
 tags:["net-devices"],related:["c6-5"],
 description:"Five jobs in an office network: connect the office network to the internet provider; forward data between different networks; connect wired computers inside the office; let phones join the Wi-Fi; and link the sensor network that speaks a different protocol to the main network.",
 hint:"Each device has one main job.",
 questions:[
  qMatch("Which device?",["Router","Switch","Access point","Gateway","Modem"],[["Forwards data between different networks",0],["Connects wired computers in the same LAN",1],["Lets phones join Wi-Fi",2],["Links a different protocol network and may filter data",3],["Connects to the internet service provider",4]],"Know the five network devices."),
  qSingle("A gateway can also:",["Translate protocols and filter data","Print pages","Charge phones","Measure temperature"],0,"It connects different device networks or protocols."),
  qSingle("A switch works inside:",["A local wired network","The cloud only","A satellite","Nothing"],0,"Connects devices within a local network.")],
 solution:sol(["Match devices to jobs."],["Network devices."],["One job each."],["Learn the five."],"Each device has a distinct job.",["Confusing router and switch."])},

{id:"c6-camera-security",title:"The camera with the factory password",chapter:6,category:"diagnose",difficulty:"medium",minutes:9,
 tags:["security","technologies"],related:["c6-8","c6-4"],
 description:"A shop installs a smart camera but keeps its factory-default password. Its Wi-Fi uses the old WEP security. The firmware has never been updated. Soon a stranger watches the live video.",
 hint:"Strong credentials, updates, WPA3, restricted access.",
 questions:[
  qMulti("Select ALL fixes that reduce the risk.",["Change the default password","Update the firmware","Use WPA2 or WPA3 instead of WEP","Share the password on a poster"],[0,1,2],"Strong credentials, updates and modern Wi-Fi security reduce risk."),
  qMatch("Which security idea?",["Authentication","Authorisation","Encryption"],[["Check that the user is who they claim to be",0],["Decide what the user may do",1],["Scramble data so others cannot read it",2]],"Core security concepts."),
  qSingle("Wi-Fi security from oldest to newest:",["WEP → WPA → WPA2 → WPA3","WPA3 → WPA2 → WPA → WEP","WPA → WEP → WPA3 → WPA2","WEP → WPA3 → WPA → WPA2"],0,"WEP is broken; WPA3 is newest."),
  qSingle("The Wi-Fi standard is:",["IEEE 802.11","IEEE 802.3","IEEE 754","IEEE 1394"],0,"802.11 is Wi-Fi.")],
 solution:sol(["Camera taken over."],["IoT security; Wi-Fi standards."],["Default credentials + WEP + no updates."],["Change password, update, WPA3."],"Security must be built in from the start.",["Leaving default passwords."])},

/* ============ FINALS: topics 7 to 10 ============ */
{id:"c7-three-jobs",title:"Three jobs in one hospital",chapter:7,category:"choose",difficulty:"medium",minutes:8,
 tags:["data-models","batch","stream","realtime"],related:["c7-2","c7-3","c7-4"],
 description:"A hospital has three jobs. A monthly report summarises all room temperatures. A wearable watches each patient's heart rate all the time and raises an alert. A machine must cut off a drug pump within milliseconds if it detects a dangerous fault.",
 hint:"Ask: can it wait, does it keep arriving, or must it act now?",
 questions:[
  qMatch("Which processing model fits each job?",["Batch","Stream","Real-time"],[["Monthly room-temperature report",0],["Continuous heart-rate monitoring",1],["Cutting off the pump within milliseconds",2]],"Can wait: batch. Keeps arriving: stream. Must act now: real-time."),
  qSingle("Which job can accept the highest latency?",["The monthly report","The heart-rate alert","The pump cut-off","None of them"],0,"A report can be produced later."),
  qWritten("Explain the difference between batch, stream and real-time processing with these examples.","Batch collects data and processes it together later (monthly report; high latency). Stream processes data continuously as it arrives (heart-rate monitoring; low latency). Real-time must act within a strict millisecond deadline (pump cut-off).")],
 solution:sol(["Choose a processing model per job."],["Batch, stream, real-time."],["Report waits; heart rate flows; pump cannot wait."],["Match the model to the deadline."],"The deadline decides the model.",["Using batch for something urgent."])},

{id:"c8-city",title:"A smart city with cameras and signals",chapter:8,category:"apply",difficulty:"medium",minutes:7,
 tags:["finals-computing"],related:["c8-1","c8-2"],
 description:"A city's cameras detect number plates inside the camera. A local server coordinates the traffic signals of one area. A year of traffic history is stored on remote servers for planning.",
 hint:"Where is each job done: device, local server, or remote servers?",
 questions:[
  qMatch("Which computing model is each?",["Edge","Fog","Cloud"],[["Number plate detected inside the camera",0],["Local server coordinating the signals",1],["A year of history on remote servers",2]],"Device = edge, local server = fog, remote servers = cloud."),
  qSingle("Which is the fastest to respond?",["Edge","Fog","Cloud","All the same"],0,"Edge has the lowest delay."),
  qSingle("Which has the most storage and processing power?",["Cloud","Edge","Fog","Sensor"],0,"Cloud is the most powerful.")],
 solution:sol(["Place each job."],["Cloud, fog, edge."],["Camera = edge; area server = fog; history = cloud."],["Keep urgent work local."],"Closer is faster; farther is bigger.",["Calling every server the cloud."])},

{id:"c9-mqtt-home",title:"Messages in Sara's smart home",chapter:9,category:"apply",difficulty:"medium",minutes:9,
 tags:["mqtt-parts","qos","mqtt-proscons"],related:["c9-2","c9-3","c9-4"],
 description:"In Sara's home, a temperature sensor sends readings every few seconds to a central server, and Sara's phone app receives them. A smoke alarm message must arrive, and a repeat is harmless. A door-payment command must be delivered exactly one time.",
 hint:"Name the three MQTT parts, then match the guarantee to each message.",
 questions:[
  qMatch("Which MQTT component is each?",["Publisher","Broker","Subscriber"],[["Temperature sensor",0],["Central server",1],["Sara's phone app",2]],"Publisher sends, broker delivers, subscriber receives."),
  qMatch("Which QoS level suits each message?",["QoS 0","QoS 1","QoS 2"],[["Frequent temperature reading; losing one is fine",0],["Smoke alarm; must arrive, a repeat is harmless",1],["Payment command; exactly one time",2]],"0 at most once, 1 at least once, 2 exactly once."),
  qSingle("What happens if the broker fails?",["Messages are no longer delivered","The sensor sends directly to the phone","Delivery becomes faster","Nothing changes"],0,"The broker is a single point of failure.")],
 solution:sol(["Use MQTT in a home."],["Components; QoS; limitations."],["Sensor publishes; broker delivers; phone subscribes."],["Pick QoS by how important the message is."],"Higher QoS is safer but slower.",["Thinking publisher and subscriber talk directly."])},

{id:"c9-coap-bulb",title:"Turning on the bulb with CoAP",chapter:9,category:"diagnose",difficulty:"easy",minutes:5,
 tags:["coap"],related:["c9-5"],
 description:"A mobile app sends a request straight to a smart bulb asking it to turn ON. The bulb replies that it is done. No central server sits in between.",
 hint:"Request and response, or publish and subscribe?",
 questions:[
  qSingle("Which protocol and model is this?",["CoAP, client / server","MQTT, publish / subscribe","HTTPS, batch","Zigbee, circuit switching"],0,"A direct request and response without a broker is CoAP."),
  qMatch("Who is who?",["Client","Server"],[["The mobile app sending the request",0],["The smart bulb answering",1]],"The client requests; the server responds."),
  qSingle("CoAP uses which transport protocol?",["UDP","TCP","SMTP","FTP"],0,"CoAP works on UDP.")],
 solution:sol(["Control a bulb directly."],["CoAP; client-server."],["App requests, bulb responds."],["Use CoAP for light request/response work."],"CoAP needs no broker.",["Adding a broker to CoAP."])},

{id:"c10-greenhouse",title:"Messy readings from the greenhouse",chapter:10,category:"apply",difficulty:"medium",minutes:8,
 tags:["preprocessing","storage"],related:["c10-2","c10-3"],
 description:"A greenhouse sensor log has repeated rows, empty values and random spikes. The team wants one average per hour, saved in a fixed format in a database.",
 hint:"Clean, filter, aggregate, transform.",
 questions:[
  qMatch("Which preprocessing step is each?",["Cleaning","Filtering","Aggregation","Transformation"],[["Remove repeated and empty rows",0],["Smooth out random noise",1],["Turn 60 readings into one hourly average",2],["Convert to the required format",3]],"C-F-A-T: clean, filter, aggregate, transform."),
  qSingle("Which database is designed for timestamped readings?",["InfluxDB","MQTT","CoAP","Wi-Fi"],0,"InfluxDB is a time-series database."),
  qSingle("Why preprocess before storing and analysing?",["So wrong or noisy values do not spoil the results","To make the sensor bigger","To remove all the data","To replace the network"],0,"Clean data gives trustworthy analysis.")],
 solution:sol(["Prepare messy sensor data."],["Preprocessing steps; storage."],["Clean, filter, average per hour, convert, store."],["Store only prepared data."],"Good analysis needs good data.",["Averaging before removing wrong values."])}
];

/* finalise: stable question ids, published flag */
/* Options are written with the correct answer first for convenience; shuffle them in a fixed (repeatable) way
   so the right answer is not always in the same position. */
const _h=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function _perm(q){
  if(q.type!=="single"&&q.type!=="multi")return;
  const idx=q.options.map((_,i)=>i).sort((a,b)=>_h(q.prompt+"|"+q.options[a])-_h(q.prompt+"|"+q.options[b]));
  /* keep options such as "All of the above" / "None" stable-looking: just apply the permutation */
  q.options=idx.map(i=>q.options[i]);
  q.answer=q.answer.map(a=>idx.indexOf(a)).sort((a,b)=>a-b);
}
SCENARIOS.forEach(s=>{s.published=s.published!==false;s.questions.forEach((q,i)=>{q.id="q"+(i+1);_perm(q)})});
