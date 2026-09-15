// Realistic Indian Railways Coaching Trains Dataset for SIH26028 Live Demo
export const INITIAL_TRAINS = [
  {
    id: "12951",
    number: "12951",
    name: "Mumbai Tejas Rajdhani Express",
    type: "Rajdhani Express",
    source: { code: "MMCT", name: "Mumbai Central", lat: 18.9696, lng: 72.8193 },
    destination: { code: "NDLS", name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    currentStation: { code: "KOTA", name: "Kota Junction", lat: 25.1761, lng: 75.8362 },
    nextStation: { code: "SWM", name: "Sawai Madhopur", lat: 25.9928, lng: 76.3683 },
    currentPosition: { lat: 25.4600, lng: 76.0100 },
    bearing: 42,
    speed: 118,
    maxSpeed: 130,
    currentDelay: 4, // minutes
    status: "ON_TIME", // ON_TIME, MINOR_DELAY, MAJOR_DELAY, CANCELLED
    eta: "08:32 AM",
    scheduledArrival: "08:28 AM",
    predictedArrival: "08:32 AM",
    confidence: 96,
    distanceRemainingKm: 465,
    totalDistanceKm: 1386,
    weather: { condition: "Clear Sky", temp: "26°C", visibilityKm: 9.5, risk: "LOW" },
    congestionLevel: "LOW", // LOW, MODERATE, HIGH
    disruption: null,
    delayReason: "Clear section, running within normal tolerance",
    routeProgressPercent: 66,
    routeCoordinates: [
      [18.9696, 72.8193], // MMCT
      [19.2813, 72.8562], // BVI (Borivali)
      [21.1702, 72.8311], // ST (Surat)
      [22.3072, 73.1812], // BRC (Vadodara)
      [23.3340, 75.0375], // RTM (Ratlam)
      [25.1761, 75.8362], // KOTA (Kota)
      [25.9928, 76.3683], // SWM (Sawai Madhopur)
      [27.1767, 77.9008], // MTJ (Mathura)
      [28.6139, 77.2090], // NDLS (New Delhi)
    ],
    stationsTimeline: [
      { code: "MMCT", name: "Mumbai Central", scheduled: "17:00", predicted: "17:00", actual: "17:00", diff: 0, status: "DEPARTED", confidence: 100, platform: "1" },
      { code: "ST", name: "Surat", scheduled: "19:33", predicted: "19:35", actual: "19:35", diff: 2, status: "DEPARTED", confidence: 99, platform: "3" },
      { code: "BRC", name: "Vadodara Jn", scheduled: "21:04", predicted: "21:08", actual: "21:08", diff: 4, status: "DEPARTED", confidence: 98, platform: "2" },
      { code: "RTM", name: "Ratlam Jn", scheduled: "00:45", predicted: "00:50", actual: "00:50", diff: 5, status: "DEPARTED", confidence: 97, platform: "4" },
      { code: "KOTA", name: "Kota Jn", scheduled: "03:50", predicted: "03:54", actual: "03:54", diff: 4, status: "PASSED", confidence: 96, platform: "1" },
      { code: "SWM", name: "Sawai Madhopur", scheduled: "05:15", predicted: "05:19", diff: 4, status: "NEXT", confidence: 95, platform: "1" },
      { code: "MTJ", name: "Mathura Jn", scheduled: "07:05", predicted: "07:10", diff: 5, status: "UPCOMING", confidence: 93, platform: "3" },
      { code: "NDLS", name: "New Delhi", scheduled: "08:32", predicted: "08:36", diff: 4, status: "DESTINATION", confidence: 94, platform: "16" },
    ],
    mlInsights: {
      factors: [
        { name: "Current Delay", impact: "+4 min", weight: 0.35, description: "Minimal headway buffer consumed" },
        { name: "Section Congestion (KOTA-SWM)", impact: "+1 min", weight: 0.20, description: "Normal high-speed automatic block signalling" },
        { name: "Weather Condition", impact: "0 min", weight: 0.15, description: "Clear daylight visibility > 9km" },
        { name: "Historical Driver Slack", impact: "-2 min", weight: 0.20, description: "Driver typically recovers 2-3 mins between MTJ and NDLS" },
        { name: "Rolling Stock (Tejas LHB)", impact: "-1 min", weight: 0.10, description: "130 kmph MPS clearance" }
      ],
      netPredictedDelay: 4,
      aiConfidenceScore: 94
    }
  },
  {
    id: "22436",
    number: "22436",
    name: "Vande Bharat Express",
    type: "Vande Bharat Semi-High Speed",
    source: { code: "NDLS", name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    destination: { code: "BSB", name: "Varanasi Junction", lat: 25.3284, lng: 82.9905 },
    currentStation: { code: "CNB", name: "Kanpur Central", lat: 26.4537, lng: 80.3507 },
    nextStation: { code: "PRYJ", name: "Prayagraj Junction", lat: 25.4484, lng: 81.8346 },
    currentPosition: { lat: 26.0120, lng: 81.0200 },
    bearing: 125,
    speed: 126,
    maxSpeed: 160,
    currentDelay: 0,
    status: "ON_TIME",
    eta: "02:00 PM",
    scheduledArrival: "02:00 PM",
    predictedArrival: "02:00 PM",
    confidence: 98,
    distanceRemainingKm: 280,
    totalDistanceKm: 759,
    weather: { condition: "Sunny", temp: "29°C", visibilityKm: 10, risk: "LOW" },
    congestionLevel: "LOW",
    disruption: null,
    delayReason: "High priority corridor running exactly on schedule",
    routeProgressPercent: 63,
    routeCoordinates: [
      [28.6139, 77.2090], // NDLS
      [26.4537, 80.3507], // CNB (Kanpur)
      [25.4484, 81.8346], // PRYJ (Prayagraj)
      [25.3284, 82.9905], // BSB (Varanasi)
    ],
    stationsTimeline: [
      { code: "NDLS", name: "New Delhi", scheduled: "06:00", predicted: "06:00", actual: "06:00", diff: 0, status: "DEPARTED", confidence: 100, platform: "1" },
      { code: "CNB", name: "Kanpur Central", scheduled: "10:08", predicted: "10:08", actual: "10:08", diff: 0, status: "PASSED", confidence: 99, platform: "1" },
      { code: "PRYJ", name: "Prayagraj Jn", scheduled: "12:08", predicted: "12:08", diff: 0, status: "NEXT", confidence: 98, platform: "6" },
      { code: "BSB", name: "Varanasi Jn", scheduled: "14:00", predicted: "14:00", diff: 0, status: "DESTINATION", confidence: 98, platform: "1" },
    ],
    mlInsights: {
      factors: [
        { name: "Current Delay", impact: "0 min", weight: 0.40, description: "Green corridor maintained by Northern Railway" },
        { name: "Semi-High Speed Headway", impact: "0 min", weight: 0.25, description: "Automatic cab signaling in CNB-PRYJ section" },
        { name: "Weather Condition", impact: "0 min", weight: 0.15, description: "Optimum rail temperature and visibility" },
        { name: "Historical Performance", impact: "0 min", weight: 0.20, description: "98.2% historical punctuality index" }
      ],
      netPredictedDelay: 0,
      aiConfidenceScore: 98
    }
  },
  {
    id: "12301",
    number: "12301",
    name: "Howrah Rajdhani Express (via Gaya)",
    type: "Rajdhani Express",
    source: { code: "HWH", name: "Howrah Junction", lat: 22.5839, lng: 88.3428 },
    destination: { code: "NDLS", name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    currentStation: { code: "DDU", name: "Pt. Deen Dayal Upadhyaya Jn", lat: 25.2814, lng: 83.1189 },
    nextStation: { code: "PRYJ", name: "Prayagraj Junction", lat: 25.4484, lng: 81.8346 },
    currentPosition: { lat: 25.3800, lng: 82.5200 },
    bearing: 295,
    speed: 84,
    maxSpeed: 130,
    currentDelay: 18,
    status: "MINOR_DELAY",
    eta: "10:23 AM",
    scheduledArrival: "10:05 AM",
    predictedArrival: "10:23 AM",
    confidence: 89,
    distanceRemainingKm: 630,
    totalDistanceKm: 1451,
    weather: { condition: "Hazy Sun", temp: "28°C", visibilityKm: 6.0, risk: "LOW" },
    congestionLevel: "MODERATE",
    disruption: null,
    delayReason: "Freight rake precedence clearance in DDU freight loop yard",
    routeProgressPercent: 57,
    routeCoordinates: [
      [22.5839, 88.3428], // HWH
      [23.7957, 86.4304], // DHN (Dhanbad)
      [24.7955, 84.9994], // GAYA (Gaya)
      [25.2814, 83.1189], // DDU (Pt Deen Dayal Upadhyaya)
      [25.4484, 81.8346], // PRYJ (Prayagraj)
      [26.4537, 80.3507], // CNB (Kanpur)
      [28.6139, 77.2090], // NDLS (New Delhi)
    ],
    stationsTimeline: [
      { code: "HWH", name: "Howrah Jn", scheduled: "16:50", predicted: "16:50", actual: "16:50", diff: 0, status: "DEPARTED", confidence: 100, platform: "9" },
      { code: "DHN", name: "Dhanbad Jn", scheduled: "20:00", predicted: "20:05", actual: "20:05", diff: 5, status: "DEPARTED", confidence: 97, platform: "2" },
      { code: "GAYA", name: "Gaya Jn", scheduled: "22:30", predicted: "22:42", actual: "22:42", diff: 12, status: "DEPARTED", confidence: 94, platform: "1" },
      { code: "DDU", name: "Pt DD Upadhyaya Jn", scheduled: "00:45", predicted: "01:03", actual: "01:03", diff: 18, status: "PASSED", confidence: 91, platform: "2" },
      { code: "PRYJ", name: "Prayagraj Jn", scheduled: "02:33", predicted: "02:51", diff: 18, status: "NEXT", confidence: 89, platform: "1" },
      { code: "CNB", name: "Kanpur Central", scheduled: "04:50", predicted: "05:07", diff: 17, status: "UPCOMING", confidence: 88, platform: "1" },
      { code: "NDLS", name: "New Delhi", scheduled: "10:05", predicted: "10:23", diff: 18, status: "DESTINATION", confidence: 89, platform: "12" },
    ],
    mlInsights: {
      factors: [
        { name: "Current Delay (DDU Yard)", impact: "+18 min", weight: 0.45, description: "Congestion on Grand Chord corridor freight junction" },
        { name: "Kanpur-Aligarh Quad Track", impact: "-3 min", weight: 0.25, description: "High-speed overtake capability allows slight recovery" },
        { name: "Weather (Haze)", impact: "+1 min", weight: 0.10, description: "Mild visibility reduction outside Allahabad" },
        { name: "Historical Pattern", impact: "+2 min", weight: 0.20, description: "Morning peak terminal occupancy approaching NDLS" }
      ],
      netPredictedDelay: 18,
      aiConfidenceScore: 89
    }
  },
  {
    id: "12626",
    number: "12626",
    name: "Kerala Superfast Express",
    type: "Superfast Express",
    source: { code: "NDLS", name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    destination: { code: "TVC", name: "Thiruvananthapuram Central", lat: 8.4875, lng: 76.9525 },
    currentStation: { code: "BPL", name: "Bhopal Junction", lat: 23.2599, lng: 77.4126 },
    nextStation: { code: "NGP", name: "Nagpur Junction", lat: 21.1458, lng: 79.0882 },
    currentPosition: { lat: 22.2500, lng: 78.1500 },
    bearing: 155,
    speed: 72,
    maxSpeed: 110,
    currentDelay: 42,
    status: "MAJOR_DELAY",
    eta: "02:15 PM",
    scheduledArrival: "01:33 PM",
    predictedArrival: "02:15 PM",
    confidence: 84,
    distanceRemainingKm: 1820,
    totalDistanceKm: 3030,
    weather: { condition: "Heavy Rain / Thunderstorm", temp: "22°C", visibilityKm: 3.2, risk: "HIGH" },
    congestionLevel: "HIGH",
    disruption: {
      type: "Weather & Speed Restriction",
      severity: "HIGH",
      location: "Itarsi - Betul Ghat Section",
      expectedDelayMin: 45
    },
    delayReason: "Caution order 30 kmph in Itarsi-Amla ghat section due to heavy rain and track inspection",
    routeProgressPercent: 40,
    routeCoordinates: [
      [28.6139, 77.2090], // NDLS
      [27.1767, 78.0081], // AGC (Agra Cantt)
      [26.2183, 78.1828], // GWL (Gwalior)
      [25.4484, 78.5685], // VGLJ (Jhansi)
      [23.2599, 77.4126], // BPL (Bhopal)
      [22.6139, 77.7583], // ET (Itarsi)
      [21.1458, 79.0882], // NGP (Nagpur)
      [17.4399, 78.4983], // SC (Secunderabad)
      [12.9716, 77.5946], // SBC (Bengaluru)
      [8.4875, 76.9525],  // TVC (Trivandrum)
    ],
    stationsTimeline: [
      { code: "NDLS", name: "New Delhi", scheduled: "20:10", predicted: "20:10", actual: "20:10", diff: 0, status: "DEPARTED", confidence: 100, platform: "3" },
      { code: "AGC", name: "Agra Cantt", scheduled: "22:20", predicted: "22:30", actual: "22:30", diff: 10, status: "DEPARTED", confidence: 96, platform: "1" },
      { code: "VGLJ", name: "V Lakshmibai Jn", scheduled: "01:30", predicted: "01:52", actual: "01:52", diff: 22, status: "DEPARTED", confidence: 92, platform: "2" },
      { code: "BPL", name: "Bhopal Jn", scheduled: "05:20", predicted: "06:02", actual: "06:02", diff: 42, status: "PASSED", confidence: 88, platform: "1" },
      { code: "NGP", name: "Nagpur Jn", scheduled: "11:50", predicted: "12:35", diff: 45, status: "NEXT", confidence: 84, platform: "2" },
      { code: "SC", name: "Secunderabad Jn", scheduled: "19:00", predicted: "19:48", diff: 48, status: "UPCOMING", confidence: 82, platform: "5" },
      { code: "TVC", name: "Thiruvananthapuram", scheduled: "13:33", predicted: "14:15", diff: 42, status: "DESTINATION", confidence: 84, platform: "1" },
    ],
    mlInsights: {
      factors: [
        { name: "Heavy Downpour Caution Order", impact: "+26 min", weight: 0.50, description: "Ghat descent restricted to 30 km/h over 38 km track" },
        { name: "Section Congestion (ET-NGP)", impact: "+12 min", weight: 0.25, description: "Rake queue behind freight convoy at Betul" },
        { name: "Prior Delay Carryover", impact: "+8 min", weight: 0.15, description: "Starting terminal turn-around delay at NDLS" },
        { name: "Scheduled Recovery Margin", impact: "-4 min", weight: 0.10, description: "Engine slack built into Balharshah segment" }
      ],
      netPredictedDelay: 42,
      aiConfidenceScore: 84
    }
  },
  {
    id: "12002",
    number: "12002",
    name: "Bhopal Shatabdi Express",
    type: "Shatabdi Express",
    source: { code: "NDLS", name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    destination: { code: "RKMP", name: "Rani Kamlapati (Bhopal)", lat: 23.2087, lng: 77.4338 },
    currentStation: { code: "AGC", name: "Agra Cantt", lat: 27.1767, lng: 78.0081 },
    nextStation: { code: "GWL", name: "Gwalior Junction", lat: 26.2183, lng: 78.1828 },
    currentPosition: { lat: 26.6800, lng: 78.1000 },
    bearing: 168,
    speed: 138,
    maxSpeed: 150,
    currentDelay: 0,
    status: "ON_TIME",
    eta: "02:25 PM",
    scheduledArrival: "02:25 PM",
    predictedArrival: "02:25 PM",
    confidence: 99,
    distanceRemainingKm: 345,
    totalDistanceKm: 708,
    weather: { condition: "Clear Sky", temp: "31°C", visibilityKm: 12.0, risk: "LOW" },
    congestionLevel: "LOW",
    disruption: null,
    delayReason: "High priority mainline clearance with 150 kmph operation",
    routeProgressPercent: 51,
    routeCoordinates: [
      [28.6139, 77.2090], // NDLS
      [27.1767, 78.0081], // AGC
      [26.2183, 78.1828], // GWL
      [25.4484, 78.5685], // VGLJ
      [23.2087, 77.4338], // RKMP
    ],
    stationsTimeline: [
      { code: "NDLS", name: "New Delhi", scheduled: "06:00", predicted: "06:00", actual: "06:00", diff: 0, status: "DEPARTED", confidence: 100, platform: "1" },
      { code: "AGC", name: "Agra Cantt", scheduled: "07:50", predicted: "07:50", actual: "07:50", diff: 0, status: "PASSED", confidence: 99, platform: "1" },
      { code: "GWL", name: "Gwalior Jn", scheduled: "09:23", predicted: "09:23", diff: 0, status: "NEXT", confidence: 99, platform: "1" },
      { code: "VGLJ", name: "V Lakshmibai Jn", scheduled: "10:45", predicted: "10:45", diff: 0, status: "UPCOMING", confidence: 98, platform: "1" },
      { code: "RKMP", name: "Rani Kamlapati", scheduled: "14:25", predicted: "14:25", diff: 0, status: "DESTINATION", confidence: 99, platform: "1" },
    ],
    mlInsights: {
      factors: [
        { name: "MPS Clearance (150 kmph)", impact: "-2 min", weight: 0.40, description: "WAP-7 high acceleration profile utilized" },
        { name: "Priority Signalling Path", impact: "0 min", weight: 0.30, description: "Green corridor maintained by Northern Central Railway" },
        { name: "Weather Index", impact: "0 min", weight: 0.20, description: "Ideal track temperature, dry rails" },
        { name: "Section Density", impact: "+2 min", weight: 0.10, description: "Routine crossing near Chambal bridge" }
      ],
      netPredictedDelay: 0,
      aiConfidenceScore: 99
    }
  },
  {
    id: "12246",
    number: "12246",
    name: "Howrah Duronto Express",
    type: "Duronto Express",
    source: { code: "SMVB", name: "SMVT Bengaluru", lat: 13.0035, lng: 77.6534 },
    destination: { code: "HWH", name: "Howrah Junction", lat: 22.5839, lng: 88.3428 },
    currentStation: { code: "BZA", name: "Vijayawada Junction", lat: 16.5186, lng: 80.6195 },
    nextStation: { code: "VSKP", name: "Visakhapatnam Junction", lat: 17.7215, lng: 83.2872 },
    currentPosition: { lat: 17.1500, lng: 82.1500 },
    bearing: 52,
    speed: 104,
    maxSpeed: 130,
    currentDelay: 8,
    status: "ON_TIME",
    eta: "04:15 PM",
    scheduledArrival: "04:07 PM",
    predictedArrival: "04:15 PM",
    confidence: 93,
    distanceRemainingKm: 890,
    totalDistanceKm: 1948,
    weather: { condition: "Partly Cloudy", temp: "30°C", visibilityKm: 8.5, risk: "LOW" },
    congestionLevel: "LOW",
    disruption: null,
    delayReason: "Minor platform clearance delay at Vijayawada",
    routeProgressPercent: 54,
    routeCoordinates: [
      [13.0035, 77.6534], // SMVB
      [14.4426, 79.9865], // NLR
      [16.5186, 80.6195], // BZA
      [17.7215, 83.2872], // VSKP
      [19.3149, 84.7941], // BAM
      [20.2961, 85.8245], // BBS
      [22.5839, 88.3428], // HWH
    ],
    stationsTimeline: [
      { code: "SMVB", name: "SMVT Bengaluru", scheduled: "11:20", predicted: "11:20", actual: "11:20", diff: 0, status: "DEPARTED", confidence: 100, platform: "1" },
      { code: "BZA", name: "Vijayawada Jn", scheduled: "22:10", predicted: "22:18", actual: "22:18", diff: 8, status: "PASSED", confidence: 95, platform: "7" },
      { code: "VSKP", name: "Visakhapatnam Jn", scheduled: "03:40", predicted: "03:48", diff: 8, status: "NEXT", confidence: 93, platform: "3" },
      { code: "BBS", name: "Bhubaneswar", scheduled: "10:15", predicted: "10:22", diff: 7, status: "UPCOMING", confidence: 92, platform: "4" },
      { code: "HWH", name: "Howrah Jn", scheduled: "16:07", predicted: "16:15", diff: 8, status: "DESTINATION", confidence: 93, platform: "21" },
    ],
    mlInsights: {
      factors: [
        { name: "Platform Turnaround Delay", impact: "+8 min", weight: 0.35, description: "Crew changeover at Vijayawada Junction" },
        { name: "East Coast Mainline Headway", impact: "-2 min", weight: 0.30, description: "Automatic Block System enabled on VSKP-BBS section" },
        { name: "Coastal Winds & Humidity", impact: "+1 min", weight: 0.15, description: "Moderate crosswinds on Godavari river bridge" },
        { name: "Historic Model Factor", impact: "+1 min", weight: 0.20, description: "Evening peak freight movement outside Kharagpur" }
      ],
      netPredictedDelay: 8,
      aiConfidenceScore: 93
    }
  },
  {
    id: "12431",
    number: "12431",
    name: "Trivandrum Rajdhani Express",
    type: "Rajdhani Express",
    source: { code: "TVC", name: "Thiruvananthapuram Central", lat: 8.4875, lng: 76.9525 },
    destination: { code: "NZM", name: "Hazrat Nizamuddin", lat: 28.5889, lng: 77.2534 },
    currentStation: { code: "MAO", name: "Madgaon Junction (Goa)", lat: 15.2736, lng: 73.9580 },
    nextStation: { code: "RN", name: "Ratnagiri", lat: 16.9902, lng: 73.3120 },
    currentPosition: { lat: 16.1500, lng: 73.6500 },
    bearing: 340,
    speed: 95,
    maxSpeed: 120,
    currentDelay: 12,
    status: "MINOR_DELAY",
    eta: "12:40 PM",
    scheduledArrival: "12:28 PM",
    predictedArrival: "12:40 PM",
    confidence: 91,
    distanceRemainingKm: 1640,
    totalDistanceKm: 2848,
    weather: { condition: "Misty / Light Drizzle", temp: "25°C", visibilityKm: 5.5, risk: "MODERATE" },
    congestionLevel: "LOW",
    disruption: null,
    delayReason: "Single-line track crossing on Konkan Railway section",
    routeProgressPercent: 42,
    routeCoordinates: [
      [8.4875, 76.9525],  // TVC
      [9.9816, 76.2999],  // ERS (Ernakulam)
      [12.8698, 74.8430], // MAJN (Mangaluru)
      [15.2736, 73.9580], // MAO (Madgaon)
      [16.9902, 73.3120], // RN (Ratnagiri)
      [18.9696, 72.8193], // PNVL (Panvel)
      [22.3072, 73.1812], // BRC (Vadodara)
      [25.1761, 75.8362], // KOTA (Kota)
      [28.5889, 77.2534], // NZM (Nizamuddin)
    ],
    stationsTimeline: [
      { code: "TVC", name: "Thiruvananthapuram", scheduled: "19:15", predicted: "19:15", actual: "19:15", diff: 0, status: "DEPARTED", confidence: 100, platform: "1" },
      { code: "MAO", name: "Madgaon Jn", scheduled: "10:00", predicted: "10:12", actual: "10:12", diff: 12, status: "PASSED", confidence: 92, platform: "1" },
      { code: "RN", name: "Ratnagiri", scheduled: "13:20", predicted: "13:32", diff: 12, status: "NEXT", confidence: 91, platform: "2" },
      { code: "PNVL", name: "Panvel Jn", scheduled: "18:00", predicted: "18:14", diff: 14, status: "UPCOMING", confidence: 90, platform: "5" },
      { code: "NZM", name: "Hazrat Nizamuddin", scheduled: "12:28", predicted: "12:40", diff: 12, status: "DESTINATION", confidence: 91, platform: "4" },
    ],
    mlInsights: {
      factors: [
        { name: "Konkan Single Line Crossings", impact: "+10 min", weight: 0.40, description: "Wait for Ro-Ro freight rake crossing at Karwar" },
        { name: "Monsoon Tunnel Speed Limit", impact: "+4 min", weight: 0.25, description: "75 kmph safety speed inside long tunnels" },
        { name: "Driver Recoverable Section", impact: "-3 min", weight: 0.20, description: "Panvel-Vadodara double track permits 120 kmph sprint" },
        { name: "Terminal Entry Headway", impact: "+1 min", weight: 0.15, description: "Routine NZM yard reception" }
      ],
      netPredictedDelay: 12,
      aiConfidenceScore: 91
    }
  },
  {
    id: "12050",
    number: "12050",
    name: "Gatimaan Express",
    type: "Semi-High Speed Superfast",
    source: { code: "NZM", name: "Hazrat Nizamuddin", lat: 28.5889, lng: 77.2534 },
    destination: { code: "VGLJ", name: "Virangana Lakshmibai Jn", lat: 25.4484, lng: 78.5685 },
    currentStation: { code: "NZM", name: "Hazrat Nizamuddin", lat: 28.5889, lng: 77.2534 },
    nextStation: { code: "AGC", name: "Agra Cantt", lat: 27.1767, lng: 78.0081 },
    currentPosition: { lat: 27.8800, lng: 77.6500 },
    bearing: 165,
    speed: 148,
    maxSpeed: 160,
    currentDelay: 0,
    status: "ON_TIME",
    eta: "09:50 AM",
    scheduledArrival: "09:50 AM",
    predictedArrival: "09:50 AM",
    confidence: 99,
    distanceRemainingKm: 210,
    totalDistanceKm: 403,
    weather: { condition: "Sunny", temp: "27°C", visibilityKm: 11.0, risk: "LOW" },
    congestionLevel: "LOW",
    disruption: null,
    delayReason: "High priority dedicated path with automatic train protection (TPWS)",
    routeProgressPercent: 48,
    routeCoordinates: [
      [28.5889, 77.2534], // NZM
      [27.1767, 78.0081], // AGC
      [26.2183, 78.1828], // GWL
      [25.4484, 78.5685], // VGLJ
    ],
    stationsTimeline: [
      { code: "NZM", name: "Hazrat Nizamuddin", scheduled: "08:10", predicted: "08:10", actual: "08:10", diff: 0, status: "DEPARTED", confidence: 100, platform: "5" },
      { code: "AGC", name: "Agra Cantt", scheduled: "09:50", predicted: "09:50", diff: 0, status: "NEXT", confidence: 99, platform: "1" },
      { code: "GWL", name: "Gwalior Jn", scheduled: "11:15", predicted: "11:15", diff: 0, status: "UPCOMING", confidence: 98, platform: "1" },
      { code: "VGLJ", name: "V Lakshmibai Jn", scheduled: "12:35", predicted: "12:35", diff: 0, status: "DESTINATION", confidence: 99, platform: "1" },
    ],
    mlInsights: {
      factors: [
        { name: "Track Speed Profile (160 kmph)", impact: "-3 min", weight: 0.45, description: "WAP-5 loco operating at peak permitted speed" },
        { name: "Cab Signalling Safety System", impact: "0 min", weight: 0.30, description: "Zero speed restriction en route to Agra" },
        { name: "Clear Weather Gradient", impact: "0 min", weight: 0.15, description: "Optimum rail adhesion" },
        { name: "Section Maintenance Margin", impact: "+3 min", weight: 0.10, description: "Scheduled bridge crossing slack" }
      ],
      netPredictedDelay: 0,
      aiConfidenceScore: 99
    }
  },
  {
    id: "12259",
    number: "12259",
    name: "Sealdah Bikaner AC Duronto Express",
    type: "Duronto AC Express",
    source: { code: "SDAH", name: "Sealdah (Kolkata)", lat: 22.5697, lng: 88.3712 },
    destination: { code: "BKN", name: "Bikaner Junction", lat: 28.0167, lng: 73.3119 },
    currentStation: { code: "CNB", name: "Kanpur Central", lat: 26.4537, lng: 80.3507 },
    nextStation: { code: "NDLS", name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    currentPosition: { lat: 27.5200, lng: 78.8500 },
    bearing: 310,
    speed: 98,
    maxSpeed: 130,
    currentDelay: 22,
    status: "MINOR_DELAY",
    eta: "11:37 AM",
    scheduledArrival: "11:15 AM",
    predictedArrival: "11:37 AM",
    confidence: 88,
    distanceRemainingKm: 760,
    totalDistanceKm: 1914,
    weather: { condition: "Dense Fog", temp: "14°C", visibilityKm: 1.8, risk: "HIGH" },
    congestionLevel: "HIGH",
    disruption: {
      type: "Dense Winter Fog Alert",
      severity: "MEDIUM",
      location: "Aligarh - Ghaziabad Corridor",
      expectedDelayMin: 25
    },
    delayReason: "Fog safety speed restriction with FogPASS GPS device assistance (60 kmph)",
    routeProgressPercent: 60,
    routeCoordinates: [
      [22.5697, 88.3712], // SDAH
      [23.7957, 86.4304], // DHN
      [25.2814, 83.1189], // DDU
      [26.4537, 80.3507], // CNB
      [27.8974, 78.0880], // ALJN (Aligarh)
      [28.6139, 77.2090], // NDLS
      [28.0167, 73.3119], // BKN
    ],
    stationsTimeline: [
      { code: "SDAH", name: "Sealdah", scheduled: "17:00", predicted: "17:00", actual: "17:00", diff: 0, status: "DEPARTED", confidence: 100, platform: "9" },
      { code: "CNB", name: "Kanpur Central", scheduled: "05:30", predicted: "05:48", actual: "05:48", diff: 18, status: "PASSED", confidence: 90, platform: "2" },
      { code: "NDLS", name: "New Delhi", scheduled: "11:15", predicted: "11:37", diff: 22, status: "NEXT", confidence: 88, platform: "8" },
      { code: "BKN", name: "Bikaner Jn", scheduled: "19:05", predicted: "19:30", diff: 25, status: "DESTINATION", confidence: 86, platform: "2" },
    ],
    mlInsights: {
      factors: [
        { name: "FogPASS GPS Restriction", impact: "+16 min", weight: 0.45, description: "Driver restricted to 60 kmph due to fog visual under 200m" },
        { name: "Aligarh Section Congestion", impact: "+7 min", weight: 0.25, description: "Congested Northern Railway commuter corridor" },
        { name: "Prior DDU Yard Wait", impact: "+4 min", weight: 0.15, description: "Residual freight queue clearance" },
        { name: "Bikaner Broad Gauge Open Run", impact: "-5 min", weight: 0.15, description: "Low-density desert section allows steady 110 kmph" }
      ],
      netPredictedDelay: 22,
      aiConfidenceScore: 88
    }
  },
  {
    id: "20901",
    number: "20901",
    name: "Mumbai Central - Gandhinagar Vande Bharat",
    type: "Vande Bharat Express",
    source: { code: "MMCT", name: "Mumbai Central", lat: 18.9696, lng: 72.8193 },
    destination: { code: "GNC", name: "Gandhinagar Capital", lat: 23.2384, lng: 72.6394 },
    currentStation: { code: "ST", name: "Surat", lat: 21.1702, lng: 72.8311 },
    nextStation: { code: "BRC", name: "Vadodara Junction", lat: 22.3072, lng: 73.1812 },
    currentPosition: { lat: 21.7500, lng: 73.0100 },
    bearing: 15,
    speed: 128,
    maxSpeed: 160,
    currentDelay: 2,
    status: "ON_TIME",
    eta: "11:20 AM",
    scheduledArrival: "11:18 AM",
    predictedArrival: "11:20 AM",
    confidence: 97,
    distanceRemainingKm: 215,
    totalDistanceKm: 522,
    weather: { condition: "Breezy", temp: "28°C", visibilityKm: 10.0, risk: "LOW" },
    congestionLevel: "LOW",
    disruption: null,
    delayReason: "High acceleration recovery after Surat platform departure",
    routeProgressPercent: 59,
    routeCoordinates: [
      [18.9696, 72.8193], // MMCT
      [19.2813, 72.8562], // BVI
      [20.5937, 72.9342], // VAPI
      [21.1702, 72.8311], // ST
      [22.3072, 73.1812], // BRC
      [23.0225, 72.5714], // ADI (Ahmedabad)
      [23.2384, 72.6394], // GNC
    ],
    stationsTimeline: [
      { code: "MMCT", name: "Mumbai Central", scheduled: "06:00", predicted: "06:00", actual: "06:00", diff: 0, status: "DEPARTED", confidence: 100, platform: "5" },
      { code: "ST", name: "Surat", scheduled: "08:37", predicted: "08:39", actual: "08:39", diff: 2, status: "PASSED", confidence: 98, platform: "1" },
      { code: "BRC", name: "Vadodara Jn", scheduled: "09:56", predicted: "09:58", diff: 2, status: "NEXT", confidence: 97, platform: "2" },
      { code: "ADI", name: "Ahmedabad Jn", scheduled: "11:25", predicted: "11:27", diff: 2, status: "UPCOMING", confidence: 96, platform: "1" },
      { code: "GNC", name: "Gandhinagar Cap", scheduled: "12:25", predicted: "12:27", diff: 2, status: "DESTINATION", confidence: 97, platform: "1" },
    ],
    mlInsights: {
      factors: [
        { name: "Surat Station Dwell Time", impact: "+2 min", weight: 0.35, description: "Heavy passenger boarding" },
        { name: "Automatic Signalling Headway", impact: "-1 min", weight: 0.30, description: "Western Railway 130/160 kmph upgraded track" },
        { name: "Optimal Weather Profile", impact: "0 min", weight: 0.15, description: "Dry track, clear sky" },
        { name: "Driver Punctuality Adherence", impact: "+1 min", weight: 0.20, description: "Speed adherence within strict safety limits" }
      ],
      netPredictedDelay: 2,
      aiConfidenceScore: 97
    }
  }
];

export const MAJOR_STATIONS = [
  { code: "NDLS", name: "New Delhi", zone: "Northern Railway (NR)", platforms: 16, incomingTrains: 48, delayedTrains: 9, avgDelayMin: 8, lat: 28.6139, lng: 77.2090, congestion: "HIGH" },
  { code: "MMCT", name: "Mumbai Central", zone: "Western Railway (WR)", platforms: 9, incomingTrains: 34, delayedTrains: 4, avgDelayMin: 4, lat: 18.9696, lng: 72.8193, congestion: "MODERATE" },
  { code: "HWH", name: "Howrah Junction", zone: "Eastern Railway (ER)", platforms: 23, incomingTrains: 52, delayedTrains: 14, avgDelayMin: 15, lat: 22.5839, lng: 88.3428, congestion: "HIGH" },
  { code: "CNB", name: "Kanpur Central", zone: "North Central Railway (NCR)", platforms: 10, incomingTrains: 64, delayedTrains: 18, avgDelayMin: 19, lat: 26.4537, lng: 80.3507, congestion: "CRITICAL" },
  { code: "PRYJ", name: "Prayagraj Junction", zone: "North Central Railway (NCR)", platforms: 10, incomingTrains: 42, delayedTrains: 11, avgDelayMin: 12, lat: 25.4484, lng: 81.8346, congestion: "MODERATE" },
  { code: "BPL", name: "Bhopal Junction", zone: "West Central Railway (WCR)", platforms: 6, incomingTrains: 36, delayedTrains: 6, avgDelayMin: 7, lat: 23.2599, lng: 77.4126, congestion: "LOW" },
  { code: "KOTA", name: "Kota Junction", zone: "West Central Railway (WCR)", platforms: 4, incomingTrains: 30, delayedTrains: 3, avgDelayMin: 3, lat: 25.1761, lng: 75.8362, congestion: "LOW" },
  { code: "BSB", name: "Varanasi Junction", zone: "Northern Railway (NR)", platforms: 9, incomingTrains: 38, delayedTrains: 8, avgDelayMin: 11, lat: 25.3284, lng: 82.9905, congestion: "MODERATE" },
  { code: "BZA", name: "Vijayawada Junction", zone: "South Central Railway (SCR)", platforms: 10, incomingTrains: 56, delayedTrains: 7, avgDelayMin: 6, lat: 16.5186, lng: 80.6195, congestion: "MODERATE" },
  { code: "DDU", name: "Pt. Deen Dayal Upadhyaya Jn", zone: "East Central Railway (ECR)", platforms: 8, incomingTrains: 72, delayedTrains: 21, avgDelayMin: 22, lat: 25.2814, lng: 83.1189, congestion: "HIGH" },
];

export const INITIAL_ALERTS = [
  {
    id: "alt-1",
    category: "CRITICAL",
    trainId: "12626",
    trainNumber: "12626",
    trainName: "Kerala Superfast Express",
    location: "Itarsi - Betul Ghat Section (WCR)",
    title: "Heavy Downpour & Caution Order (30 kmph)",
    problem: "Sudden torrential rain in ghat curve zone. Track patrol cautioned 30 kmph restriction.",
    impact: "Downstream ETA shifted +42 min for Nagpur & Secunderabad. ML Confidence 84%.",
    timestamp: "10 mins ago",
    acknowledged: false,
    severity: "CRITICAL"
  },
  {
    id: "alt-2",
    category: "WARNING",
    trainId: "12259",
    trainNumber: "12259",
    trainName: "Sealdah Bikaner AC Duronto",
    location: "Aligarh - Ghaziabad Section (NCR)",
    title: "Dense Winter Fog Alert (Visibility < 200m)",
    problem: "Dense radiation fog along Yamuna expressway corridor triggering FogPASS GPS mode.",
    impact: "Downstream arrival at NDLS delayed by +22 min.",
    timestamp: "24 mins ago",
    acknowledged: false,
    severity: "WARNING"
  },
  {
    id: "alt-3",
    category: "WARNING",
    trainId: "12301",
    trainNumber: "12301",
    trainName: "Howrah Rajdhani Express",
    location: "Pt. Deen Dayal Upadhyaya Yard (ECR)",
    title: "Yard Congestion & Freight Precedence Queue",
    problem: "Coal freight rakes from Dhanbad coalfield crossing mainline reception lines.",
    impact: "+18 min downstream shift for Prayagraj and Kanpur.",
    timestamp: "45 mins ago",
    acknowledged: true,
    severity: "WARNING"
  },
  {
    id: "alt-4",
    category: "INFO",
    trainId: "22436",
    trainNumber: "22436",
    trainName: "Vande Bharat Express (NDLS-BSB)",
    location: "Kanpur Central (NCR)",
    title: "Green Corridor Clear Run Established",
    problem: "Semi-high speed path given absolute signal priority through North Central block.",
    impact: "ETA precisely on time (14:00 at Varanasi). Confidence 98%.",
    timestamp: "1 hr ago",
    acknowledged: true,
    severity: "INFO"
  }
];

export const ML_FEATURE_IMPORTANCE = [
  { feature: "Current Delay (Gps/Sensor)", weight: 34, category: "Live Telemetry", description: "Most direct predictor for immediate section arrival" },
  { feature: "Distance Remaining to Station", weight: 22, category: "Spatial Topology", description: "Allows driver recovery or cumulative drift calculation" },
  { feature: "Section Congestion & Headway", weight: 16, category: "Operations", description: "Number of preceding rakes within 3 automatic signal blocks" },
  { feature: "Historical Driver Slack / Delay", weight: 12, category: "Historical Pattern", description: "5-year rolling delay variance for this train/season" },
  { feature: "Disruption Severity & Duration", weight: 8, category: "Disruption Matrix", description: "Dynamic injected or detected track/signal fault weights" },
  { feature: "Weather Severity (Rain/Fog/Heat)", weight: 5, category: "Environmental", description: "Atmospheric visibility and rail temperature friction" },
  { feature: "Train Priority Class (Vande/Rajdhani)", weight: 3, category: "Static Rule", description: "Dispatch override rank at crossover junctions" },
];

export const ON_TIME_TRENDS = [
  { time: "00:00", onTimeRate: 78, avgDelay: 11, totalTrains: 42 },
  { time: "04:00", onTimeRate: 85, avgDelay: 8, totalTrains: 38 },
  { time: "08:00", onTimeRate: 69, avgDelay: 16, totalTrains: 74 },
  { time: "12:00", onTimeRate: 74, avgDelay: 12, totalTrains: 68 },
  { time: "16:00", onTimeRate: 64, avgDelay: 19, totalTrains: 86 },
  { time: "20:00", onTimeRate: 72, avgDelay: 14, totalTrains: 80 },
  { time: "23:59", onTimeRate: 76, avgDelay: 10, totalTrains: 52 },
];

export const DELAY_BY_ROUTE = [
  { route: "NDLS - HWH (Grand Chord)", avgDelay: 24, onTimePercent: 62 },
  { route: "NDLS - MMCT (Western Trunk)", avgDelay: 6, onTimePercent: 88 },
  { route: "NDLS - MAS (Grand Trunk)", avgDelay: 31, onTimePercent: 54 },
  { route: "MMCT - HWH (Central Trunk)", avgDelay: 18, onTimePercent: 70 },
  { route: "NDLS - BSB (Vande Corridor)", avgDelay: 3, onTimePercent: 96 },
  { route: "TVC - NZM (Konkan/Western)", avgDelay: 21, onTimePercent: 66 },
];

export const DELAY_DISTRIBUTION = [
  { name: "On Time (0-5 min)", value: 72, color: "#10B981" },
  { name: "Minor Delay (6-15 min)", value: 16, color: "#F59E0B" },
  { name: "Major Delay (16-45 min)", value: 9, color: "#EF4444" },
  { name: "Critical (>45 min)", value: 3, color: "#7C3AED" },
];
