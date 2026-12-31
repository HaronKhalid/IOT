# Internet of Things (IoT) Notes

Exam-prep study site for **Internet of Things**: easy notes with headings and diagrams, Urdu summaries, **8 interactive labs**, scenarios, a quiz and flashcards. Plain HTML, CSS and JavaScript: no build step, no backend, works on GitHub Pages.

## Topics (50 lessons)
The finals cover the mids topics (1 to 6) and the finals topics (7 to 10).

1. **Introduction and fundamentals:** what IoT is, Sense → Connect → Process → Act, fundamentals, the ecosystem, applications, advantages and challenges
2. **Characteristics and components:** characteristics, components, sensor vs actuator, microcontroller, PEAS
3. **Frameworks and IoT devices:** frameworks and platforms, device types, Arduino / ESP32 / Raspberry Pi / micro:bit, a full mini project
4. **IoT architecture:** 3-layer, 4-layer and 5-layer models, comparison, three-tier model, tracing an example
5. **Computing models and SaaS:** cloud, edge, fog, mist, comparison, SaaS, PaaS, IaaS
6. **Networking:** PAN to WAN, switching, IoT technologies, Wi-Fi security, network devices, protocols and MQTT, choosing a network, security
7. **IoT data processing models (finals):** batch, stream, real-time
8. **Cloud, fog and edge (finals):** definitions and differences
9. **Application layer protocols (finals):** MQTT, QoS, CoAP
10. **Data preprocessing and storage (finals):** cleaning, filtering, aggregation, transformation

## PDF
[IoT-Finals-Notes.pdf](IoT-Finals-Notes.pdf): all finals notes in one file (the **PDF** page of the site shows it in the browser, using the images in `pdf-pages/`).

## Interactive labs
- **Sense → Act simulator:** smart AC, irrigation, street light, health monitor; break the network, move the decision between cloud and edge
- **Layer explorer:** send data up and commands down the 3, 4 or 5 layers, then place devices in the right layer
- **Edge · Fog · Cloud lab:** change the scenario, delay and data volume and see which model meets the deadline
- **MQTT playground:** publish messages and edit subscriptions with `+` and `#` wildcards
- **Network lab:** tap the PAN/LAN/CAN/MAN/WAN rings, then choose a technology by distance, power and data rate
- **SaaS · PaaS · IaaS:** who manages what, then classify real services
- **Device builder:** choose a board, sensor, actuator and connectivity; the lab checks if the build works
- **Device zoo:** explore 13 real IoT devices and match sensors to applications

## Practice and revise
- **38 scenarios** with guided mode (hints) and exam mode (timer)
- **Quiz:** 166 questions; quick, scenario, mixed, topic practice and a 30-question mock exam
- **Flashcards**, a searchable glossary (100+ terms) and a one-page cheat sheet
- **A− / A+** text size, light and dark mode, phone-friendly layout
- Progress is saved in the browser only (it does not sync across devices)

## Files
```
index.html            all lessons and pages
css/style.css         theme and layout
css/reading.css       reading components (headings, point cards, contents menu)
css/visuals.css       diagrams, figures and lab styles
js/core.js            navigation, lessons, progress, text size
js/labs.js            the 8 interactive labs
js/scenario-data.js   scenarios (edit here to add more)
js/scenarios.js       scenario engine
js/quiz-data.js       quiz questions
js/quiz-modes.js      quiz modes
js/revise.js          flashcards and glossary
js/progress.js        local progress storage
IoT-Notes.pdf         printable notes
```

## Run and deploy
Open `index.html` in a browser. For GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root** (site: `https://haronkhalid.github.io/IOT/`).

## Note
Layer names differ between books (for example "Network" or "Transport"). Follow your lecturer's names if they differ.
