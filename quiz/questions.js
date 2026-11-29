// Edit the questions here (GitHub: Kaxtos/property-lead-demo/quiz/questions.js).
// q = question, o = options (2-4), c = index of the correct option (0 = first), why = short explanation shown after the answer.
window.QUIZ = {
  api: "https://script.google.com/macros/s/AKfycbyk72TAG05nKmBMk4tWTivzaf-8fDa61wStOnKgI7mB9NAhx88FqsRP-k26vzAdWS96hw/exec",
  dur: 20,
  title: "Μίνι διαγωνισμός",
  questions: [
    { q: "Τι σημαίνουν τα αρχικά CRM;", o: ["Διαχείριση Πελατειακών Σχέσεων", "Κεντρικό Μητρώο Ακινήτων", "Έλεγχος Ροής Μηνυμάτων", "Σύστημα Ραντεβού Πελατών"], c: 0, why: "CRM = Customer Relationship Management." },
    { q: "Ποιο εργαλείο οργανώνει τα ακίνητα;", o: ["CRM", "PMS", "Ημερολόγιο ραντεβού", "Μαζικά μηνύματα"], c: 1, why: "Το CRM οργανώνει τους ανθρώπους, το PMS τα ακίνητα." },
    { q: "Απάντηση εντός μιας ώρας σημαίνει περισσότερες πιθανότητες να κερδηθεί ο πελάτης:", o: ["2 φορές", "7 φορές", "20 φορές"], c: 1, why: "Σχεδόν 7 φορές (HBR, 2011)." },
    { q: "Σωστό ή λάθος: το πρόστιμο στη Deutsche Wohnen επιβλήθηκε επειδή χάκερ έκλεψαν δεδομένα.", o: ["Σωστό", "Λάθος"], c: 1, why: "Κρατούσε δεδομένα πελατών σε σύστημα που δεν μπορούσε να τα διαγράψει." },
    { q: "Ποιο είναι το τελευταίο βήμα στην πορεία του αιτήματος;", o: ["Καταγραφή", "Ραντεβού", "Πρόταση ακινήτων", "Προβολή"], c: 3, why: "Νέο αίτημα, καταγραφή, άμεση απάντηση, ανάγκες, πρόταση, ραντεβού, προβολή." },
  ]
};
