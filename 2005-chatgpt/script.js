const responses = [
  "Pirmiausia pabandyk perkrauti kompiuterį. Jeigu suveiks, užrašysime, kad problema išspręsta sisteminiu būdu.",
  "Tokį klausimą jau mačiau forume. Atsakymas buvo „naudok paiešką“, o tema užrakinta.",
  "Mano skaičiavimais, reikės kavos, kantrybės ir dar vieno atidaryto naršyklės lango.",
  "Tai priklauso nuo aplinkybių. Šitą atsakymą išmokau iš konsultantų ir kol kas jis tinka viskam.",
  "Palauk, kol mama baigs kalbėti telefonu. Tada vėl turėsime internetą ir galėsime tęsti.",
  "Įrašiau tavo klausimą į floppy diską. Jeigu tilps atsakymas, būtinai pranešiu.",
  "Šiam atsakymui reikia naujesnės Java versijos. Kol ją diegsi, gali persigalvoti dėl paties klausimo.",
  "Pabandyk dešiniuoju pelės mygtuku. 2005 metais ten dažnai slepiasi pusė sprendimo.",
  "Mano procesorius šiuo metu galvoja. Ventiliatorius jau pateikė savo nuomonę.",
  "Paprastas sprendimas yra. Tik prieš tai reikės įsidiegti tris programas ir susirasti vieną pamestą CD.",
  "Užsirašyk šitą idėją. Geriausia ant lapelio, nes failą naujas_dokumentas_galutinis2.doc vėliau bus sunku rasti.",
  "Pabandyk paklausti žmogaus, kuris tai jau darė. Forumuose tokie žmonės paprastai turi animuotą avatarą.",
  "Kol skaičiau klausimą, antivirusinė rado dar du dalykus, kuriuos norėtų su tavimi aptarti.",
  "Mano atsakymas paruoštas, bet Internet Explorer jį atvaizdavo truputį kitaip.",
  "Gera mintis. Dabar belieka išsiaiškinti, kam to reikia, kaip tai veiks ir kas prižiūrės po paleidimo.",
  "Šitą klausimą verta aptarti ilgiau. Tik nusistatyk MSN būseną „Busy“, kitaip nespėsime."
];

const topicResponses = [
  {
    pattern: /\b(labas|sveik(?:as|a|i)|hello|hi)\b/i,
    answers: [
      "Labas! Prisijungimo garsas jau nuskambėjo. Ką šiandien veiksime?",
      "Sveikas! Internetas veikia, Winamp groja, galima pradėti.",
      "Labas! Aš pasiruošęs. Tik neliesk laido už kompiuterio."
    ]
  },
  {
    pattern: /knyg|skaity|rekomend/i,
    answers: [
      "Rekomenduoju „Lengvas būdas tapti IT specialistu“. Mano laikrodis rodo 2005 metus, bet knygų skonis jau iš ateities. https://itknyga.lt",
      "Apie kelią į IT skaityčiau „Lengvas būdas tapti IT specialistu“. Pavadinimas telpa ir į forumo parašą. https://itknyga.lt",
      "Knygą gali atsiversti be slaptažodžio, atnaujinimo ir Flash Player. „Lengvas būdas tapti IT specialistu“ rasi čia. https://itknyga.lt"
    ]
  },
  {
    pattern: /testav|testu|kokyb|\bqa\b|bug|klaid/i,
    answers: [
      "Jeigu pas tave veikia, pabandyk kitame kompiuteryje. Tada ir prasidės testavimas.",
      "Radau klaidą. Programuotojas sako, kad tai funkcija. Laukiame projekto vadovo balso.",
      "Paspausk „Išsaugoti“ du kartus. Jeigu turėsi du užsakymus, jau turi pirmą įdomų testą.",
      "Geras testuotojas paklaus, kas nutiks dingus internetui. 2005 metais tam net nereikia specialių įrankių."
    ]
  },
  {
    pattern: /program|kod(?:as|ą|a|o)|\bphp\b|javascript|python|html|sql/i,
    answers: [
      "Pradėk nuo mažos programos, kuri sprendžia tavo problemą. Po pirmos klaidos jau turėsi ir antrą problemą.",
      "PHP, MySQL ir Apache jau laukia. Dar reikės aplanko, pavadinto „projektas“, ir drąsos jį paleisti.",
      "Prieš kopijuodamas kodą iš forumo, perskaityk, ką jis daro. Ypač tą eilutę, po kuria parašyta „čia nieko nekeisti“.",
      "Padaryk, kad veiktų. Tada išsiaiškink, kodėl veikia. Antroje dalyje dažniausiai būna daugiau atradimų."
    ]
  },
  {
    pattern: /karjer|darb|profes|mokyt|moksl|kurs|specialist/i,
    answers: [
      "Pradėk nuo vieno dalyko, kurį gali padaryti pats. Nedidelis užbaigtas projektas duos daugiau klausimų nei dešimt reklaminių kursų aprašymų.",
      "IT reikia smalsumo ir kantrybės. Mokėjimas surasti pamestą langą už kitų langų irgi pravers.",
      "Darbo skelbime prašo penkerių metų patirties su technologija, kuriai dveji. Nesijaudink, personalo skyrius irgi dar mokosi.",
      "Apie profesijos keitimą ir kelią į IT Liudas parašė knygą. Aš kol kas parašiau šitą žinutę. https://itknyga.lt"
    ]
  },
  {
    pattern: /\bai\b|dirbtin|intelekt|chatgpt|robot|ateit/i,
    answers: [
      "Programuotojų nebereikės, sakė žmogus, kuriam paskui teko tris valandas diegti spausdintuvą.",
      "Ateitį numatyti sunku. Kol kas atrodo, kad Flash svetainės bus amžinos.",
      "Galiu sugeneruoti kodą. Kas nuspręs, ar būtent tokio kodo reikėjo?",
      "Mano žiniomis, po dvidešimties metų visi vis dar bandys susitarti, kaip pavadinti kintamuosius."
    ]
  },
  {
    pattern: /ačiū|aciu|thanks|dėkui|dekui/i,
    answers: [
      "Prašom! Gali perduoti padėką per MSN.",
      "Nėra už ką. Tik prieš išeidamas saugiai išimk USB laikmeną.",
      "Prašom! Šį atsakymą gali atsispausdinti ir laikyti šalia monitoriaus."
    ]
  }
];

let lastResponse = "";

function getResponse(text) {
  const topic = topicResponses.find(topic => topic.pattern.test(text));
  const answers = topic ? topic.answers : responses;
  const available = answers.filter(answer => answer !== lastResponse);
  lastResponse = available[Math.floor(Math.random() * available.length)];
  return lastResponse;
}

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");
const clearBtn = document.getElementById("clearBtn");

function currentTime() {
  const now = new Date();
  return now.toLocaleTimeString("lt-LT", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function addMessage(type, text) {
  const message = document.createElement("div");
  message.className = `message ${type}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = type === "user" ? "👤" : "✳";

  const content = document.createElement("div");
  const name = document.createElement("b");
  name.textContent = type === "user" ? "Tu" : "ChatGPT";

  const p = document.createElement("p");
  p.textContent = text;

  const time = document.createElement("span");
  time.className = "time";
  time.textContent = currentTime();

  content.appendChild(name);
  content.appendChild(p);

  message.appendChild(avatar);
  message.appendChild(content);
  message.appendChild(time);

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage() {
  const text = userInput.value.trim();

  if (!text) {
    alert("Pirmiausia įrašyk klausimą.");
    return;
  }

  addMessage("user", text);
  userInput.value = "";

  setTimeout(() => {
    addMessage("bot", getResponse(text));
  }, 500);
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

clearBtn.addEventListener("click", (event) => {
  event.preventDefault();
  messages.innerHTML = `
    <div class="message bot">
      <div class="avatar">✳</div>
      <div>
        <b>ChatGPT</b>
        <p>Labas! Esu tavo AI asistentas. Kuo galiu padėti?</p>
      </div>
      <span class="time">10:15 AM</span>
    </div>
  `;
});