/*!
 * FarmSaathi AI Chatbot Widget v1.0.0
 * Drop-in trained Agri-AI (TF-IDF + Soil Health Card + Open-Meteo Live Weather)
 * Zero dependencies · Works directly on GitHub Pages (amittidke44/farm-saathi-prototype)
 */
(function (global) {
  'use strict';

  const KNOWLEDGE_BASE = [
      {
        id: 'nagpur-crops',
        category: 'Crops',
        title: 'Nagpur & Vidarbha Major Kharif, Rabi & GI Horticulture Crops',
        keywords: ['nagpur', 'vidarbha', 'maharashtra', 'kharif', 'rabi', 'crops', 'black soil', 'orange', 'chilli', 'bhiwapur', 'best crop', 'season', 'sowing', 'pik', 'fasal'],
        answer: 'Nagpur lies in the hot, sub-humid Vidarbha region of Maharashtra with shallow to deep Black soil (plus alluvial and laterite soils).\n• Kharif crops (monsoon): Soybean (major cash crop), Cotton, Paddy/Rice (eastern Vidarbha), Tur/Arhar dal (drought-resistant & improves soil fertility), Maize, Jowar, Bajra, Groundnut.\n• Rabi crops (sown Oct–Nov, mature Jan–Mar): Wheat, Chickpea (Gram), Rabi Sorghum (Jowar), Linseed, Safflower, Mustard, Onion, Garlic, Chilli.\n• GI-Tag Horticulture: Nagpur Orange (GI tag 2014; Ambiya bahar Sept–Dec, sweeter Mrig bahar Jan) and Bhiwapur Chilli.',
        source: 'Indian Districts (Nagpur) & ICAR Maharashtra',
        url: 'https://indiandistricts.in/statistics/maharashtra/nagpur/agriculture/'
      },
      {
        id: 'maharashtra-regions',
        category: 'Crops',
        title: 'Maharashtra Region-Wise Crop & Soil Suitability Guide',
        keywords: ['konkan', 'marathwada', 'western maharashtra', 'vidarbha', 'region', 'red soil', 'laterite', 'black soil', 'rainfall', 'drought', 'cropping system'],
        answer: 'Maharashtra crop selection by agro-climatic zone:\n• Vidarbha: Cotton, Soybean, and Rice in eastern parts (deep black soil).\n• Marathwada: Cotton, Soybean, and drought-hardy pulses like Tur/Arhar.\n• Western Maharashtra: Sugarcane, Maize, and Soybean.\n• Konkan: Paddy, pulses, and vegetables (laterite, acidic coarse soil, high rainfall).\n• Recommended ICAR double cropping: Kharif Soybean followed by Rabi Sorghum (in deep soil) or Chickpea; Rice–Wheat or Rice–Chickpea.',
        source: 'ICAR Maharashtra & Kshema Kharif Guide 2026',
        url: 'https://icar.org.in/en/node/17272'
      },
      {
        id: 'cotton-npk',
        category: 'Soil & Fertilizer',
        title: 'Cotton Recommended NPK Fertilizer & Application Method (PDKV Akola)',
        keywords: ['cotton', 'kapus', 'kapas', 'npk', 'fertilizer', 'urea', 'dap', 'khat', 'dose', 'hybrid', 'rainfed', 'irrigated', 'zinc', 'ferrous'],
        answer: 'Dr. PDKV Akola & ICAR recommended NPK doses for Cotton:\n• Irrigated Hybrid Cotton (pre-monsoon): 100:50:50 kg NPK/ha + 10 t/ha FYM (adding 10 kg ZnSO4/ha or 20 kg/ha ferrous sulphate further boosts yield).\n• Rainfed Hybrid Cotton: 50:25:25 kg NPK/ha (apply 50% N at sowing and 50% N at square formation).\n• Hirsutum straight varieties (60×30 cm): 50:25:0 kg NPK/ha; Arboreum: 30:15:0 kg NPK/ha.\n• Application tip: Apply basal dose at sowing (15–30 day delay cuts yield by 6.0–14.3%). Ring or spot application boosts yield 10.5–12.2% over broadcasting.',
        source: 'Dr. PDKV Akola Cotton Research Unit & ICAR',
        url: 'https://www.pdkv.ac.in/?page_id=4211'
      },
      {
        id: 'soybean-npk',
        category: 'Soil & Fertilizer',
        title: 'Soybean NPK Fertilizer, Rhizobium & Flowering Management',
        keywords: ['soybean', 'soyabean', 'npk', 'fertilizer', 'rhizobium', 'fym', 'flowering', 'cash crop', 'dose', 'khat'],
        answer: 'Recommended Soybean nutrient management (PDKV / ICAR):\n• Standard RDF: 20:50:20 kg NPK/ha as basal dose along with 5 t/ha FYM and Rhizobium seed inoculation.\n• Flowering boost: ICAR trials show an additional 20 kg N/ha at the flowering stage increases seed yield.\n• Soil fit: Performs best in well-drained medium-to-deep Black soil with moderate rainfall; avoid waterlogging to prevent root rot.',
        source: 'Dr. PDKV Akola & ICAR Crop Management',
        url: 'https://icar.org.in/sites/default/files/2023-02/NRM-2702.pdf'
      },
      {
        id: 'paddy-npk',
        category: 'Soil & Fertilizer',
        title: 'Paddy (Rice) Recommended NPK Doses & Nutrient Management',
        keywords: ['paddy', 'rice', 'dhan', 'bhat', 'npk', 'fertilizer', 'hybrid rice', 'upland', 'lowland', 'urea', 'lcc'],
        answer: 'DAC&FW NFSM & ICAR recommended NPK doses for Paddy (Rice):\n• Upland Rice: 90:60:60 kg NPK/ha.\n• Lowland & Hilly Region Rice: 100:60:60 kg NPK/ha.\n• Hybrid Rice: 120–150 kg N + 60 kg P2O5 + 60 kg K2O per hectare.\n• Nitrogen efficiency: Use a Leaf Colour Chart (LCC) for split Nitrogen top-dressing to avoid over-application and lodging.',
        source: 'NFSM Ready Reckoner (DAC&FW) & ICAR',
        url: 'https://nfsm.gov.in/ReadyReckoner/NFSM_Package.pdf'
      },
      {
        id: 'wheat-maize-npk',
        category: 'Soil & Fertilizer',
        title: 'Wheat, Maize & Linseed Recommended NPK Doses (ICAR / PDKV)',
        keywords: ['wheat', 'gehu', 'gahu', 'maize', 'makka', 'corn', 'linseed', 'npk', 'fertilizer', 'ssnm', 'rabi', 'borax', 'zinc'],
        answer: 'ICAR & PDKV recommended NPK doses:\n• Wheat (Rabi): 120:60:30 kg NPK/ha under Site-Specific Nutrient Management (SSNM) (baseline 120:60:0 kg/ha).\n• Maize (Makka): 120:60:40 kg NPK/ha national ICAR starting point (SSNM: 120:60:30:40:5 kg/ha N:P:K:S:Zn).\n• Linseed (Rabi, PDKV Akola): 60:30:0 kg NPK/ha + foliar ZnSO4 0.5% (5 g/L) + Borax 0.3% (3 g/L).',
        source: 'ICAR AAR & PDKV Akola Recommendations',
        url: 'https://epubs.icar.org.in/index.php/AAR/article/view/44073'
      },
      {
        id: 'chickpea-tur',
        category: 'Crops',
        title: 'Chickpea (Gram / Chana) & Tur (Arhar) Cultivation Tips',
        keywords: ['chickpea', 'gram', 'chana', 'harbhara', 'tur', 'arhar', 'pigeonpea', 'pulses', 'dal', 'pdkv', 'kabuli', 'urea spray'],
        answer: 'Pulse crop guidance for Maharashtra & Vidarbha:\n• Chickpea (Gram): PDKV Kabuli-5 matures synchronously in 104 days with ~2,067 kg/ha yield. In rainfed fields, foliar urea spray at flower initiation and 10 days later increases grain yield by ~20% (ICAR).\n• Tur / Arhar Dal: Drought-resistant Kharif pulse ideal for semi-arid areas; fixes atmospheric nitrogen and improves soil fertility for subsequent crops.',
        source: 'PDKV Akola 2024-25 & ICAR Crop Management',
        url: 'https://www.pdkv.ac.in/Circulars/Recom-2025English.pdf'
      },
      {
        id: 'soil-health-card',
        category: 'Soil & Fertilizer',
        title: 'Soil Health Card (SHC) 12 Parameters & Fertility Thresholds',
        keywords: ['soil', 'fertility', 'soil test', 'soil health card', 'shc', 'organic carbon', 'oc', 'nitrogen', 'phosphorus', 'potassium', 'mati', 'mitti', 'low', 'medium', 'high'],
        answer: 'Official Soil Health Card (DAC&FW) fertility rating thresholds:\n• Organic Carbon (OC): Low < 0.50% | Medium 0.50–0.75% | High > 0.75%.\n• Available Nitrogen (N): Low < 280 kg/ha | Medium 280–560 | High > 560 (Nagpur soils commonly fall in 141–280 kg/ha, i.e., Low).\n• Available Phosphorus (P): Low < 10 kg/ha | Medium 10–25 | High > 25.\n• Available Potassium (K): Low < 120 kg/ha | Medium 120–280 | High > 280.\nBlack soils are typically rich in K, Ca, and Mg, but deficient in N, P, and Organic Carbon—incorporate FYM/vermicompost regularly.',
        source: 'Soil Health Card (DAC&FW) & BigHaat SHC Guide',
        url: 'https://soilhealth.dac.gov.in/'
      },
      {
        id: 'soil-ph',
        category: 'Soil & Fertilizer',
        title: 'Soil pH Optimal Range & Acidic / Alkaline Soil Correction',
        keywords: ['ph', 'acidic', 'alkaline', 'sodic', 'lime', 'gypsum', 'chuna', 'soil correction', 'reclamation', 'fertility', 'pressmud'],
        answer: 'Managing Soil pH for maximum nutrient uptake (ICAR):\n• Optimal pH: 5.8–6.8 (most crops perform well between 6.5 and 7.5).\n• Acidic Soil (pH < 5.5; strongly acidic ≤ 4.5): Apply agricultural Lime based on soil test lime requirement.\n• Alkaline Soil (pH > 8.0): Apply Gypsum + organic matter/pressmud. In Indian trials, 1 t/ha gypsum reduced alkaline soil pH from 8.42 down to 7.88 and unlocked phosphorus and micronutrients.',
        source: 'ICAR Acid Soils of India & PMC Alkaline Soil Study',
        url: 'https://icar.org.in/sites/default/files/2026-07/Acid%20Soils%20of%20India.pdf'
      },
      {
        id: 'yellow-leaves',
        category: 'Pests & Disease',
        title: 'Diagnosing & Treating Yellow Leaves (Nitrogen, Iron, Zinc, Waterlogging)',
        keywords: ['yellow', 'yellowing', 'leaves', 'leaf', 'chlorosis', 'pila', 'pivle', 'iron', 'zinc', 'nitrogen', 'deficiency', 'ferrous', 'waterlogging', 'root rot'],
        answer: 'Step-by-step diagnosis for Yellow Leaves (ICAR):\n1. Older/lower leaves uniformly pale yellow + stunted growth → Nitrogen deficiency: Apply split N top-dressing guided by a Leaf Colour Chart.\n2. Young/new leaves yellow between green veins (interveinal chlorosis) → Iron deficiency: Spray 1% ferrous sulphate foliar solution (2–3 sprays). Do NOT mix ferrous sulphate with zinc sulphate in soil. Annual dhaincha green manuring (40–50 days) also prevents Fe chlorosis.\n3. Patchy bronzing/stunted new leaves → Zinc deficiency: Apply 25 kg/acre zinc sulphate heptahydrate (21% Zn) or 16 kg/acre monohydrate (33% Zn) to soil at sowing/puddling.\n4. Entire low-lying patch yellowing after rain → Waterlogging & root rot: Open surface drainage channels immediately.',
        source: 'ICAR Micronutrient Advisory & ICAR-IIGR',
        url: 'https://icar.org.in/en/node/6335'
      },
      {
        id: 'watering-drainage',
        category: 'Weather & Irrigation',
        title: 'Watering, Moisture Conservation & Excess Rainfall Drainage',
        keywords: ['watering', 'irrigation', 'pani', 'sinchan', 'drainage', 'waterlogging', 'mulching', 'drought', 'moisture', 'dry spell', 'drip'],
        answer: 'ICAR Water & Moisture Management:\n• Excess rain / waterlogging: Prolonged standing water causes root rot, fungal diseases, and nitrogen leaching. Open field drainage furrows right away.\n• Dry spells / rainfed farms: Practice in-situ moisture conservation (ridges & furrows, vegetative mulching at 4 t/ha) and grow drought-tolerant pulses like Tur/Arhar.\n• Cotton & orchards: Fertigation (50% soil + 50% drip fertigation) maximizes water and nutrient efficiency.',
        source: 'ICAR Climate Resilient Technologies & Nagpur Agri',
        url: 'https://icar.org.in/sites/default/files/inline-files/Crop_Management.pdf'
      },
      {
        id: 'imd-weather-advisory',
        category: 'Weather & Irrigation',
        title: 'IMD Gramin Krishi Mausam Sewa (GKMS) Extreme Weather Protection',
        keywords: ['imd', 'gkms', 'heatwave', 'frost', 'heavy rain', 'storm', 'hail', 'cyclone', 'agromet', 'weather protection', 'climate'],
        answer: 'IMD Gramin Krishi Mausam Sewa (GKMS) Weather Advisories:\n• Before Heavy Rain: Postpone pesticide/fertilizer spraying and top-dressing; clear field drains; harvest mature crops early.\n• During Heatwaves: Give light, frequent evening irrigation and apply organic mulch to reduce soil temperature.\n• Frost / Cold Wave (Rabi): Light irrigation in late evening and smoke screens along field borders protect wheat, gram, and orchards from frost injury.\n• Tip: Ask me "Weather in [Your District]" to fetch live Open-Meteo conditions and spraying safety.',
        source: 'India Meteorological Department (IMD GKMS)',
        url: 'https://mausam.imd.gov.in/responsive/agromet_adv_ser_state_current.php'
      },
      {
        id: 'msp-kharif-2026',
        category: 'MSP & Schemes',
        title: 'Minimum Support Prices (MSP) — Kharif 2026-27 & Rabi 2027-28',
        keywords: ['msp', 'price', 'rate', 'bhav', 'quintal', 'market', 'mandi', 'kharif', 'rabi', '2026', '2027', 'soybean', 'cotton', 'paddy', 'wheat', 'tur', 'mustard', 'maize'],
        answer: 'Official Government of India Minimum Support Prices (PIB):\n• Kharif 2026-27 (approved May 2026):\n  – Paddy (Common): ₹2,441/q | Grade A: ₹2,461/q\n  – Soybean (Yellow): ₹5,708/q (up from ₹5,328)\n  – Cotton (Medium Staple): ₹8,267/q (up from ₹7,710)\n  – Tur / Arhar: ₹8,450/q | Maize: ₹2,410/q\n  – Sesamum (Til): ₹10,346/q | Nigerseed: ₹10,052/q\n• Rabi 2027-28 (approved Sept 2026):\n  – Wheat: ₹2,610/q | Rapeseed & Mustard: ₹6,613/q\nMSP is set at ≥1.5× all-India weighted average cost of production (A2+FL).',
        source: 'PIB India & CACP MSP Data (2026)',
        url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2260617'
      },
      {
        id: 'govt-schemes',
        category: 'MSP & Schemes',
        title: 'Key Government Schemes: PMFBY, Soil Health Card & PM-KISAN',
        keywords: ['scheme', 'yojana', 'pmfby', 'insurance', 'bima', 'pm kisan', 'pmkisan', 'soil health card', 'subsidy', 'government', 'sarkari'],
        answer: 'Essential Government of India Farmer Schemes:\n• PMFBY (pmfby.gov.in): Pradhan Mantri Fasal Bima Yojana provides area-approach crop insurance covering natural calamities, unseasonal rain, pests, and post-harvest losses.\n• Soil Health Card (soilhealth.dac.gov.in): Free/subsidized 12-parameter soil testing with crop-wise fertilizer dosage recommendations ("Swasth Dharaa, Khet Haraa").\n• PM-KISAN (pmkisan.gov.in): Direct income support transferred to eligible farmer bank accounts by the Ministry of Agriculture & Farmers Welfare.',
        source: 'Ministry of Agriculture & Farmers Welfare (PIB)',
        url: 'https://pmfby.gov.in/'
      },
      {
        id: 'nagpur-orange',
        category: 'Crops',
        title: 'Nagpur Orange (Santra) Bahar Seasons & Market Insights',
        keywords: ['orange', 'santra', 'citrus', 'ambiya', 'mrig', 'bahar', 'horticulture', 'fruit', 'kalamna', 'apmc'],
        answer: 'Nagpur Orange (GI-tagged in 2014) produces two main crops (bahars) each year:\n• Ambiya Bahar: Flowers in winter/spring, harvested Sept–Dec (slightly tangy).\n• Mrig Bahar: Flowers during monsoon, harvested in Jan (sweeter fruit).\n• Most growers choose one bahar per year to protect tree vigor. Main APMC trading hub in Nagpur is Pt. Jawaharlal Nehru Market Yard at Kalamna (~110 acres).',
        source: 'Indian Districts Project — Nagpur Agriculture',
        url: 'https://indiandistricts.in/statistics/maharashtra/nagpur/agriculture/'
      },
      {
        id: 'biofertilizers-ipm',
        category: 'Soil & Fertilizer',
        title: 'Biofertilizers & Organic Soil Enrichment (ICAR)',
        keywords: ['organic', 'biofertilizer', 'vermicompost', 'fym', 'azospirillum', 'psb', 'trichoderma', 'dhaincha', 'green manure', 'jaivik'],
        answer: 'ICAR Biofertilizer & Organic Soil Health Practices:\n• Combine 50% recommended NPK with 5 t/ha FYM + crop-specific bioinoculants (Rhizobium for soybean/pulses; Azospirillum + Phosphate Solubilizing Bacteria for cereals/oilseeds).\n• Green manuring with 40–50 day old dhaincha before transplanting improves organic carbon and reduces iron chlorosis.\n• Biofertilizer zinc solubilizers can save 2–5 kg Zn/ha and boost yield 5–10%.',
        source: 'ICAR Biofertilizers for Sustainable Crop Production',
        url: 'https://icar.org.in/sites/default/files/2022-06/ICAR-technologies-Biofertilizers.pdf'
      }
    ];

  const SYNONYMS = {
    kapus: 'cotton', kapas: 'cotton', soyabean: 'soybean', dhan: 'paddy', bhat: 'paddy',
    gehu: 'wheat', gahu: 'wheat', chana: 'chickpea', harbhara: 'chickpea', arhar: 'tur',
    makka: 'maize', santra: 'orange', mirchi: 'chilli', khat: 'fertilizer', khad: 'fertilizer',
    mati: 'soil', mitti: 'soil', mausam: 'weather', havaman: 'weather', barish: 'rain',
    paus: 'rain', pani: 'watering', sinchan: 'irrigation', pila: 'yellow', pivle: 'yellow',
    bhav: 'msp', rate: 'msp', mandi: 'msp', bima: 'pmfby', yojana: 'scheme', chuna: 'lime'
  };

  const STOPWORDS = new Set([
    'the','is','at','which','on','and','a','an','in','to','for','of','with','my','me','i',
    'can','how','what','when','where','tell','give','about','are','do','does','should','please','help'
  ]);

  const W_CODES = {
    0:'Clear sky',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',51:'Light drizzle',
    61:'Slight rain',63:'Moderate rain',65:'Heavy rain',80:'Rain showers',95:'Thunderstorm'
  };

  function tokenize(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9\s.]/g, ' ').split(/\s+/).filter(Boolean)
      .filter(t => t.length >= 2 && !STOPWORDS.has(t))
      .map(t => SYNONYMS[t] || t);
  }

  function buildIndex(docs) {
    const df = {}, vecs = [], N = docs.length;
    docs.forEach(doc => {
      const txt = `${doc.title} ${doc.title} ${doc.category} ${(doc.keywords||[]).join(' ')} ${doc.answer}`;
      const toks = tokenize(txt), tf = {}, seen = new Set();
      toks.forEach(t => { tf[t] = (tf[t]||0)+1; if (!seen.has(t)) { df[t]=(df[t]||0)+1; seen.add(t); } });
      vecs.push({ doc, tf, total: toks.length || 1 });
    });
    const idf = {};
    Object.keys(df).forEach(k => { idf[k] = Math.log((N + 1) / (df[k] + 1)) + 1; });
    const normed = vecs.map(({ doc, tf, total }) => {
      const vec = {}; let sum = 0;
      Object.entries(tf).forEach(([k, c]) => { const w = (c/total)*(idf[k]||1); vec[k]=w; sum+=w*w; });
      return { doc, vec, norm: Math.sqrt(sum) || 1 };
    });
    return { idf, docs: normed };
  }

  let index = buildIndex(KNOWLEDGE_BASE);

  function searchKB(q) {
    const toks = tokenize(q);
    if (!toks.length) return null;
    const qtf = {}, qvec = {}; let qsum = 0;
    toks.forEach(t => { qtf[t] = (qtf[t]||0)+1; });
    Object.entries(qtf).forEach(([k, c]) => { const w = (c/toks.length)*(index.idf[k]||1); qvec[k]=w; qsum+=w*w; });
    const qnorm = Math.sqrt(qsum) || 1;
    let best = null;
    index.docs.forEach(item => {
      let dot = 0;
      Object.entries(qvec).forEach(([k, qw]) => { if (item.vec[k]) dot += qw * item.vec[k]; });
      const score = dot / (qnorm * item.norm);
      if (score > 0.05 && (!best || score > best.score)) best = { doc: item.doc, score };
    });
    return best;
  }

  async function liveWeatherReply(city) {
    const g = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&format=json`).then(r => r.json());
    if (!g.results || !g.results.length) throw new Error('City not found');
    const loc = g.results[0];
    const fc = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=precipitation_probability_max,precipitation_sum&timezone=auto&forecast_days=1`).then(r => r.json());
    const c = fc.current, rprob = (fc.daily.precipitation_probability_max||[0])[0], rmm = (fc.daily.precipitation_sum||[0])[0];
    const spray = (rprob >= 50 || rmm >= 5) ? 'Avoid spraying (rain risk)' : (c.wind_speed_10m > 15 ? 'Caution: high wind' : 'Favorable for spraying');
    return {
      text: `Live Weather for ${loc.name}:\n• Now: ${c.temperature_2m}°C, ${W_CODES[c.weather_code]||'Clear'} | Humidity: ${c.relative_humidity_2m}% | Wind: ${c.wind_speed_10m} km/h\n• Rain Risk Today: ${rprob}% (${rmm} mm)\n• Spraying Advisory: ${spray}`,
      source: 'Open-Meteo Live API'
    };
  }

  async function ask(query, opts) {
    const district = (opts && opts.defaultDistrict) || 'Nagpur';
    if (/\b(weather|forecast|rain|spray|mausam|havaman|barish|paus)\b/i.test(query)) {
      const m = query.match(/\b(?:in|for|at)\s+([A-Za-z][A-Za-z\s]{2,20})/i);
      const city = m ? m[1].trim() : district;
      try { return await liveWeatherReply(city); }
      catch (e) { return { text: 'Live weather temporarily unreachable. Avoid spraying when wind > 15 km/h or rain is expected within 6 hours.', source: 'IMD GKMS Fallback' }; }
    }
    const phM = query.match(/ph\s*[:=]?\s*(\d+(?:\.\d+)?)/i);
    if (phM) {
      const ph = parseFloat(phM[1]);
      const advice = ph < 5.5 ? 'Acidic soil: apply agricultural Lime per soil test.' : (ph > 8.0 ? 'Alkaline soil: apply Gypsum (~1 t/ha) + FYM/pressmud to lower pH and unlock nutrients.' : 'Soil pH is within the favorable 5.8–7.5 range.');
      return { text: `Soil pH ${ph} Diagnosis:\n• ${advice}\n• Optimal Soil Health Card thresholds: OC ≥0.50%, N ≥280 kg/ha, P ≥10 kg/ha, K ≥120 kg/ha.`, source: 'Soil Health Card (DAC&FW)' };
    }
    const hit = searchKB(query);
    if (hit) return { text: hit.doc.answer, source: hit.doc.source };
    return { text: 'Try asking about Nagpur crops, Cotton/Soybean/Wheat NPK, Soil pH, Yellow leaves, MSP 2026-27, or "Weather in Nagpur".', source: 'FarmSaathi AI' };
  }

  function injectStyles() {
    if (document.getElementById('fs-bot-styles')) return;
    const s = document.createElement('style');
    s.id = 'fs-bot-styles';
    s.textContent = `
      .fsb-root{font-family:Inter,system-ui,sans-serif;color:#1B2620;display:flex;flex-direction:column;background:#F7F6F1;border:1px solid #E2E6DF;border-radius:16px;overflow:hidden;height:100%;box-sizing:border-box}
      .fsb-head{background:#1B4332;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700}
      .fsb-sub{font-size:11px;font-weight:400;opacity:.85}
      .fsb-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px}
      .fsb-msg{max-width:86%;padding:10px 12px;border-radius:14px;font-size:13px;line-height:1.45;white-space:pre-line}
      .fsb-bot{align-self:flex-start;background:#fff;border:1px solid #E2E6DF}
      .fsb-user{align-self:flex-end;background:#1B4332;color:#fff}
      .fsb-src{font-size:10px;color:#536259;margin-top:6px;padding-top:4px;border-top:1px solid #EFF3EE}
      .fsb-chips{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#EFF3EE;border-top:1px solid #E2E6DF}
      .fsb-chip{font-size:11px;padding:4px 10px;border-radius:999px;border:1px solid #D1DBD3;background:#fff;cursor:pointer;color:#1B4332}
      .fsb-form{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #E2E6DF}
      .fsb-in{flex:1;padding:8px 12px;border-radius:10px;border:1px solid #D1DBD3;font-size:13px}
      .fsb-btn{background:#1B4332;color:#fff;border:none;padding:8px 14px;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer}
      .fsb-float-wrap{position:fixed;bottom:20px;right:20px;z-index:99999;display:flex;flex-direction:column;align-items:flex-end;gap:10px}
      .fsb-float-box{width:360px;max-width:calc(100vw - 32px);height:480px;box-shadow:0 20px 40px rgba(0,0,0,.18);display:none}
      .fsb-launcher{background:#1B4332;color:#fff;border:none;border-radius:999px;padding:12px 18px;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 10px 24px rgba(27,67,50,.3)}
    `;
    document.head.appendChild(s);
  }

  function buildChatUI(container, opts, onClose) {
    injectStyles();
    container.innerHTML = `
      <div class="fsb-root">
        <div class="fsb-head">
          <div><div>FarmSaathi AI Assistant</div><div class="fsb-sub">Trained Agri-AI · ICAR / PDKV + Open-Meteo</div></div>
          ${onClose ? '<button type="button" class="fsb-close" style="background:none;border:none;color:#fff;font-size:18px;cursor:pointer">&times;</button>' : ''}
        </div>
        <div class="fsb-msgs"></div>
        <div class="fsb-chips">
          <button type="button" class="fsb-chip" data-q="Yellow leaves remedy">Yellow leaves</button>
          <button type="button" class="fsb-chip" data-q="Weather in ${(opts&&opts.defaultDistrict)||'Nagpur'}">Live weather</button>
          <button type="button" class="fsb-chip" data-q="Soil pH 8.4 fertility">Soil test</button>
          <button type="button" class="fsb-chip" data-q="Cotton and Soybean NPK">NPK doses</button>
          <button type="button" class="fsb-chip" data-q="MSP 2026-27 prices">MSP 2026-27</button>
        </div>
        <form class="fsb-form">
          <input class="fsb-in" type="text" placeholder="Ask about crops, weather, soil fertility..." />
          <button class="fsb-btn" type="submit">Send</button>
        </form>
      </div>`;
    const msgs = container.querySelector('.fsb-msgs');
    const form = container.querySelector('.fsb-form');
    const input = container.querySelector('.fsb-in');
    if (onClose) container.querySelector('.fsb-close').addEventListener('click', onClose);

    function addMsg(role, text, src) {
      const d = document.createElement('div');
      d.className = 'fsb-msg ' + (role === 'user' ? 'fsb-user' : 'fsb-bot');
      d.textContent = text;
      if (src) {
        const s = document.createElement('div');
        s.className = 'fsb-src';
        s.textContent = 'Source: ' + src;
        d.appendChild(s);
      }
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
    }

    addMsg('bot', 'Namaste! I am the trained FarmSaathi AI Assistant. Ask me about crops, NPK fertilizers, soil pH/fertility, yellow leaves, MSP 2026-27, or live weather.', 'ICAR / PDKV / Soil Health Card');

    async function send(q) {
      const clean = (q || '').trim();
      if (!clean) return;
      addMsg('user', clean);
      const res = await ask(clean, opts);
      addMsg('bot', res.text, res.source);
    }

    form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; send(v); });
    container.querySelectorAll('.fsb-chip').forEach(b => b.addEventListener('click', () => send(b.dataset.q)));
  }

  global.FarmSaathiBot = {
    ask: ask,
    addTrainingDoc: function (doc) { KNOWLEDGE_BASE.push(doc); index = buildIndex(KNOWLEDGE_BASE); },
    mount: function (selector, opts) {
      const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
      if (!el) throw new Error('FarmSaathiBot: target container not found');
      buildChatUI(el, opts || {});
    },
    init: function (opts) {
      injectStyles();
      const wrap = document.createElement('div');
      wrap.className = 'fsb-float-wrap';
      const box = document.createElement('div');
      box.className = 'fsb-float-box';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fsb-launcher';
      btn.textContent = '🌱 Ask FarmSaathi AI';
      wrap.appendChild(box);
      wrap.appendChild(btn);
      document.body.appendChild(wrap);
      buildChatUI(box, opts || {}, () => { box.style.display = 'none'; });
      btn.addEventListener('click', () => { box.style.display = box.style.display === 'block' ? 'none' : 'block'; });
    }
  };
})(window);
