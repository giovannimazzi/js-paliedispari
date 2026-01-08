// # GESTIONE ESERCIZI

let sceltaTutor = 0;

for (; sceltaTutor !== 4; ) {
  //il tutor sceglie l'eserizio da vedere
  sceltaTutor = parseInt(
    prompt(`Ciao Tutor! quale esercizio vuoi vedere:
    
    1) Palindroma
    2) Pari e Dispari

    3) Esci
    
    Inserisci il numero corrispondente alla scelta.`)
  );
  console.log(`sceltaTutor: ${sceltaTutor}`);

  //validazione input del tutor
  if (!sceltaTutor || sceltaTutor < 1 || sceltaTutor > 3) {
    const errMsg = `La scelta: "${sceltaTutor}" non è valida!\n\nRitenta. Grazie`;
    //istruzioni al tutor per ripetere scelta non andata a buon fine
    alert(errMsg);
  } else {
    let selExMsg = `Esercizio selezionato: 1) Palindroma`;
    if (sceltaTutor === 2) {
      selExMsg = selExMsg.replace(`1) Palindroma`, `2) Pari e Dispari`);
    }
    if (sceltaTutor === 3) {
      alert("CIAO! ci vediamo👋");
      throw new Error("Richiesta interruzione programma");
    }
    //informazione al tutor sull'esercizio che ha scelto di vedere
    alert(selExMsg);
  }

  //qui sceltaTutor può solo avere i valori: 1,2
  if (sceltaTutor === 1) {
    // # PALINDROMA
    console.log(`%cESERCIZIO PALINDROMA`, "color: yellow");

    // richiesta input parola da verificare
    const userWord = prompt(
      `Verificare se una parola è palindroma\n\nInserire la parola da verificare:`
    ).trim();
    console.log(`userWord: ${userWord}`);

    let outputMsg1 = `Parola inserita: ${userWord}\n\n`;

    // controllo sulla validità dell'input inserito
    if (!userWord) {
      outputMsg1 += `Parola inserita NON valida. Ritenta.`;
      alert(outputMsg1);
      continue;
    }

    // invocazione funzione di valutazione
    const result1 = isPalindrome(userWord);

    // pubblicazione risultato in console
    console.log(`isPalindrome: ${result1}`);

    // costruzione messaggio di output
    let outputMsg1Modifier = result1 ? " " : " NON ";

    outputMsg1 += `Questa parola${outputMsg1Modifier}è PALINDROMA.`;

    // visualizzazione messaggio di output
    alert(outputMsg1);
  }
  if (sceltaTutor === 2) {
    // # PARI E DISPARI
    console.log(`%cESERCIZIO PARI E DISPARI`, "color: yellowgreen");

    // richiesta input pari o dispari ( default: "pari")
    const userChoice = prompt(
      `Gioco PARI o DISPARI.\n\nScegli "pari" o "dispari": `,
      "pari"
    )
      .trim()
      .toLowerCase();

    // stampa su console scelta effettuata
    console.log(`userChoice: ${userChoice}`);

    // verifica validità scelta effettuata
    if (!(userChoice === "pari" || userChoice === "dispari")) {
      const msgEr1 = `Scelta inserita (${userChoice}) NON valida. Ritenta.`;
      alert(msgEr1);
      continue;
    }

    let outputMsg2 = `Scelta utente: ${userChoice}\n\n`;

    // richiesta input numero da 1 a 5 (default 1)
    const userNumber = parseInt(prompt(`Scegli numero tra 1 e 5: `, "1"));

    // stampa su console scelta effettuata
    console.log(`userNumber: ${userNumber}`);

    // verifica validità scelta effettuata
    if (!userNumber || userNumber < 1 || userNumber > 5) {
      const msgEr2 = `Scelta inserita (${userNumber}) NON valida. Ritenta.`;
      alert(msgEr2);
      continue;
    }

    outputMsg2 += `Numero utente: ${userNumber}\n`;

    // generazione numero PC
    const pcNumber = generateRandomNumber(1, 5);

    // stampa su console numero PC
    console.log(`pcNumber: ${pcNumber}`);

    outputMsg2 += `Numero PC: ${pcNumber}\n`;

    // somma numeri
    const totalNumber = userNumber + pcNumber;

    // stampa su console somma numeri
    console.log(`totalNumber: ${totalNumber}`);

    outputMsg2 += `Somma Numeri: ${totalNumber}\n`;

    // valutazione pari o dispari
    const totalIsEven = isEven(totalNumber);

    // normalizzazione risultato
    const result2 = totalIsEven ? "pari" : "dispari";

    // stampa su console risultato
    console.log(`result: ${result2}`);

    outputMsg2 += `Risultato: ${result2}\n\n`;

    // si decreta il vincitore
    const winner = userChoice === result2 ? "UTENTE" : "PC";

    // stampa su console il vincitore
    console.log(`winner: ${winner}`);

    outputMsg2 += `Il Vincitore è: ${winner}`;

    // visualizzazione messaggio di output
    alert(outputMsg2);
  }
}

//definizione funzioni utilizzate

/**
 * This function receive a string and tells you wheter it is "palindrome"
 *
 * @param {string} word the input text.
 * @returns {boolean} the boolean result
 */
function isPalindrome(word) {
  word = word.trim();
  const reverseWord = word.split("").reverse().join("");
  return word === reverseWord;
}

function generateRandomNumber(min, max) {
  return 0;
}

function isEven(num) {
  return true;
}
