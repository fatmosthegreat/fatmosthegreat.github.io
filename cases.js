// Case study content. To add one: add an entry to `cases`, then add its key to `order`
// (the order they appear in, and the "next" link wraps around in this order).
  const cases = {
  "farming": {
    "tone": "c-farm",
    "title": "Teaching a farm to talk",
    "summary": "An IoT telemetry and control platform for Republic Polytechnic's biology research greenhouses and strawberry container in Singapore.",
    "role": "IoT & Cloud Engineer (Contract)",
    "when": "2023",
    "tools": "Azure, Docker, ThingsBoard, Node-RED, MQTT, Raspberry Pi, JavaScript",
    "beats": [
      [
        "Where it started",
        "The reading that hadn't settled",
        [
          "Between school and National Service, a lecturer recommended me for a role on a biology research project at Republic Polytechnic. I started on the hardware side, calibrating sensors. It wasn't the work I was after, but I took it seriously.",
          "During one calibration, my lead watched a soil moisture reading climb to its expected value and was ready to accept it.",
          "I pushed back: the reading hadn't settled, and we risked confirming what we expected to see. So we waited, and it climbed to [[20% above the target]]. We calibrated against the settled value instead."
        ],
        {
          "type": "stat",
          "to": 20,
          "prefix": "+",
          "suffix": "%",
          "label": "past the target, once we waited"
        }
      ],
      [
        "The first cloud deployment",
        "Betting on my own idea",
        [
          "That earned me more responsibility. My lead was working on the software side, which was where I wanted to be, so I offered to help.",
          "The goal was every sensor on ThingsBoard, an open-source dashboard, accessible from anywhere, but it wasn't running. We already had Azure, so I proposed [[hosting it in the cloud]]. Coming straight from my Oracle internship, it was my first time deploying one end to end.",
          "Weeks of Docker issues followed, worked through from documentation and community forums, well before AI assistants. My lead was ready to call it, but the errors were narrowing, so I pushed to keep going. [[A few hours later]], live sensor data was streaming to my phone: my first cloud deployment, and [[it felt like magic]]."
        ],
        {
          "type": "timeline",
          "steps": [
            "Offered to help",
            "Proposed Azure",
            "Weeks of Docker issues",
            "Pushed to keep going",
            "Live data on my phone"
          ]
        }
      ],
      [
        "The hardest problem",
        "Getting signal out of a metal box",
        [
          "The hardest problem was connectivity. The strawberries grew inside a shipping container whose metal walls blocked the signal, and no amount of code fixes a link that can't get out.",
          "So I approached it as a whole system. We planned repeater placement to get a link out without drilling into the container. Pis across the greenhouses each sent data in their own way, all over MQTT to a central Pi that forwarded it to Azure and reconnected on its own whenever the link dropped. In the cloud, I [[merged every stream into one]] before it reached the dashboard.",
          "The dashboard only worked because [[the whole system worked]]."
        ],
        [
          {
            "type": "quote",
            "text": "It isn't all code. The whole system counts."
          },
          {
            "type": "layers",
            "items": [
              [
                "Physical",
                "Repeater placement to get a link out of a metal container"
              ],
              [
                "Edge",
                "Pis in every greenhouse, reporting over MQTT to one central Pi"
              ],
              [
                "Resilience",
                "Reconnects on its own and goes straight back to live data"
              ],
              [
                "Cloud",
                "Every stream merged into one, live on the dashboard"
              ]
            ]
          }
        ]
      ],
      [
        "Improvements",
        "A livestream without the plumbing",
        [
          "Once the platform was stable, I moved into maintenance and improvements. The plan for a livestream was video straight to Azure, which meant tunnelling, encryption and format conversion to build and maintain.",
          "I proposed a YouTube stream [[embedded in the dashboard]] instead: the same result, with none of that infrastructure."
        ],
        {
          "type": "choice",
          "no": "Video straight to Azure: tunnelling, encryption, conversion",
          "yes": "YouTube stream, embedded in the dashboard"
        }
      ],
      [
        "Outcome & handover",
        "Strawberries in Singapore",
        [
          "The platform grew strawberries in Singapore, monitoring aircon, humidity, temperature and soil moisture, switching pumps and lights from the dashboard, and streaming live video.",
          "When a full-time hire joined, I onboarded him on the Azure setup and how to [[troubleshoot the known issues]]."
        ],
        {
          "type": "ticks",
          "items": [
            "Aircon",
            "Humidity",
            "Temperature",
            "Soil moisture",
            "Pumps & lights",
            "Livestream"
          ],
          "label": "Watched and switched, from any phone"
        }
      ]
    ],
    "lessons": [
      [
        "Don't get lost in the software.",
        "A clean dashboard means nothing if it doesn't reflect reality. Grounding systems in what's actually happening is what makes a meaningful difference."
      ],
      [
        "Perseverance isn't blind faith.",
        "It's trusting sound fundamentals, reading primary docs, and pushing through when debugging is measurably narrowing the gap."
      ],
      [
        "The whole system counts, not just the code.",
        "Network, edge devices, cloud and every sensor have to work together, designed for the environment you actually have."
      ],
      [
        "Good engineering knows when not to build from scratch.",
        "Reuse battle-tested infrastructure instead of maintaining custom pipelines for solved problems."
      ],
      [
        "A system isn't finished when it works for you,",
        "but when the next person can run and troubleshoot it without you in the room."
      ]
    ]
  },
  "legacy": {
    "tone": "c-infra",
    "title": "Modernising a legacy system",
    "summary": "My part of an Oracle proof of concept for an organisation modernising a legacy system and launching an app, and my introduction to how a multinational operates.",
    "role": "Solutions Engineering Intern, Oracle",
    "when": "2022",
    "tools": "Oracle Cloud Infrastructure (OCI), Oracle Data Integrator (ODI)",
    "beats": [
      [
        "Getting in",
        "The newest person in the room",
        [
          "Joining Oracle was my first experience of a multinational, and the bar was set early: a demanding onboarding, capped by the [[OCI Foundations certification]] before any client work.",
          "There was also a fixed demo date at the end of the internship, and everything worked back from it."
        ],
        {
          "type": "timeline",
          "steps": [
            "Joined Oracle",
            "Intensive onboarding",
            "OCI Foundations, passed",
            "Demo date set"
          ]
        }
      ],
      [
        "The team",
        "Learning how a corporation talks",
        [
          "I joined the solutions engineering team. Communicating inside a large organisation was a skill in itself: sharing ideas, giving updates and asking for help all follow professional norms, and I adapted to them quickly.",
          "We built rapport early and agreed how we'd work together, because by demo day we needed [[one cohesive story that sells OCI]]."
        ],
        {
          "type": "quote",
          "text": "Good ideas only count once they're communicated."
        }
      ],
      [
        "My part",
        "One format for everything",
        [
          "I owned data integration with OCI. The client was modernising a legacy system and launching an app, with data arriving from ATMs, mobile, tellers and more, each in its own format.",
          "I standardised on one. As a newcomer, I [[defaulted to convention]]: DD MM YYYY dates, the local norm, and currency to two decimal places.",
          "It worked, but today I'd start with the client, mapping the format to their business flow and logic, because what seems right from the inside may not be what they need."
        ],
        {
          "type": "choice",
          "no": "Go with what seems right to me",
          "yes": "Ask what the client actually needs"
        }
      ],
      [
        "Halfway through",
        "A handover with the date fixed",
        [
          "Halfway through, my direct supervisor was transferred and an overseas supervisor took over, while the demo date stayed exactly where it was.",
          "I led the handover over Zoom. The easy mistake was assuming he already had the context, but he hadn't been there for any of it, so I [[rebuilt it from first principles]]: what we were building, why, and every decision so far.",
          "It took patience and a shift in how we communicated, and the project stayed on track."
        ],
        {
          "type": "timeline",
          "steps": [
            "Supervisor transferred",
            "New supervisor, overseas",
            "Handover over Zoom",
            "Back on track for the demo"
          ]
        }
      ],
      [
        "Outcome",
        "Presenting the pitch",
        [
          "By demo day we had a [[working demo]], a pitch deck and a presentation on how Oracle's data integration and cloud tools (ODI and OCI) could support the client.",
          "I presented it to my managers and the school liaison officer, and the demo landed. The bigger takeaway was how an MNC operates, and how to [[sell a solution, not just build one]]."
        ],
        {
          "type": "ticks",
          "items": [
            "Working demo",
            "Pitch deck",
            "Presented it myself"
          ],
          "label": "To my bosses and the school liaison officer"
        }
      ]
    ],
    "lessons": [
      [
        "Fundamentals come first.",
        "Knowing the platform properly is what lets you talk about it with confidence in front of a client."
      ],
      [
        "Communication is a professional skill.",
        "In a large organisation, how you share an idea decides whether it moves forward."
      ],
      [
        "Design for what the client needs.",
        "What seems right may not be what they actually need."
      ],
      [
        "Never assume the next person knows.",
        "Patience and context from the ground up are what carry a project through a change."
      ],
      [
        "A working system isn't the finish line.",
        "Showing a client how it solves their problem is what turns a demo into a decision."
      ]
    ]
  }
};
  const order = ["legacy", "farming"];
