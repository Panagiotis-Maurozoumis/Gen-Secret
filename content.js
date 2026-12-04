/* ==========================================================================
   GEN SECRET — CONTENT FILE
   This is the only file you need to edit to run the site day to day.
   - SITE        : name, email (newsletter + contact), address, social links
   - ISSUES      : every issue of the magazine, with its cover (newest first)
   - TOPICS      : the magazine's sections, used to file and filter articles
   - COLUMNISTS  : the people shown in "The team" section
   - ARTICLES    : every article on the site (newest first is easiest)
   See GUIDE.md for step-by-step instructions.
   ========================================================================== */

window.SITE = {
    name: "Gen Secret",

    // Every "Contact" link and every newsletter sign-up goes to this address.
    // The first sign-up sends you a one-time confirmation email from FormSubmit;
    // click it and sign-ups start arriving.
    email: "maurozoumispanagiotis@gmail.com",

    address: {
        en: "1st General Lyceum of Corfu",
        gr: "1ο Γενικό Λύκειο Κέρκυρας"
    },

    // Paste full links. Leave a link empty ("") to hide it.
    social: {
        facebook: "",
        instagram: "",
        twitter: ""
    }
};

/* --------------------------------------------------------------------------
   ISSUES
   Newest issue FIRST. The first one is the "current" issue: its cover is
   shown on the home page. Older issues stay on the "Issues" page.
   To start a new issue: copy the { ... } block, paste it at the top,
   give it a new id, name and cover photo, and use that id as the `issue`
   of the new articles.
   - id      : short, unique, no spaces.
   - name    : shown above the title on the cover and on the Issues page.
   - cover   : the cover photo, in the "images" folder (portrait works best).
   - coverAlt: a short description of the photo, for people who can't see it.
   - upcoming: true for an issue that isn't out yet. It is listed on the
               Issues page with all its planned sections marked "coming soon",
               but it doesn't replace the current cover on the home page.
               When it comes out: delete `upcoming: true`, give it a cover,
               and use its id as the `issue` of its articles.
   -------------------------------------------------------------------------- */
window.ISSUES = [
    {
        id: "next",
        upcoming: true,
        name: {
            en: "Next issue",
            gr: "Επόμενο τεύχος"
        },
        cover: "",
        coverAlt: { en: "", gr: "" }
    },
    {
        id: "christmas-2026",
        name: {
            en: "Christmas issue · December 2026",
            gr: "Χριστουγεννιάτικο τεύχος · Δεκέμβριος 2026"
        },
        cover: "images/cover.jpg",
        coverAlt: {
            en: "Cover: a student in festive make-up, with snowflakes in her hair and green tinsel around her shoulders",
            gr: "Εξώφυλλο: μαθήτρια με γιορτινό μακιγιάζ, νιφάδες στα μαλλιά και πράσινη γιρλάντα στους ώμους"
        }
    }
];

/* Sections of the magazine.
   The key on the left is what you write in an article's `topic`.
   `about` is the subject of the section, shown under its name on the cover. */
window.TOPICS = {
    opening:     { en: "Beyond the faces",       gr: "Πέρα από τα πρόσωπα",
                   about: { en: "Opening article",  gr: "Αρχικό άρθρο" } },
    interviews:  { en: "Faces without filters",  gr: "Πρόσωπα χωρίς φίλτρα",
                   about: { en: "Interviews",       gr: "Συνεντεύξεις" } },
    environment: { en: "Footprint",              gr: "Αποτύπωμα",
                   about: { en: "Environment",      gr: "Περιβάλλον" } },
    opinion:     { en: "Open floor",             gr: "Ελεύθερο βήμα",
                   about: { en: "Opinion",          gr: "Απόψεις" } },
    fashion:     { en: "No labels",              gr: "Χωρίς ταμπέλες",
                   about: { en: "Fashion",          gr: "Μόδα" } },
    art:         { en: "Art everywhere",         gr: "Τέχνη παντού",
                   about: { en: "Art",              gr: "Τέχνη" } },
    wellbeing:   { en: "True glow",              gr: "Αληθινή λάμψη",
                   about: { en: "Wellbeing & beauty", gr: "Ευεξία και ομορφιά" } },
    makeup:      { en: "No masks",               gr: "Χωρίς μάσκες",
                   about: { en: "Make-up",          gr: "Μακιγιάζ" } },
    cooking:     { en: "Young alchemies",        gr: "Νεανικές αλχημείες",
                   about: { en: "Cooking",          gr: "Μαγειρική" } },
    closing:     { en: "One last brushstroke",   gr: "Μια τελευταία πινελιά",
                   about: { en: "Instead of an epilogue", gr: "Αντί επιλόγου" } }
};

/* The team: use the `id` as an article's `author` to link them up.
   `bio` and `image` are optional; without an image the person's initials are shown. */
window.COLUMNISTS = [
    {
        id: "marina",
        name: { en: "Marina Kritikou", gr: "Μαρίνα Κρητικού" },
        role: { en: "Supervising teacher · Philologist", gr: "Υπεύθυνη εκπαιδευτικός · Φιλόλογος" },
        image: ""
    },
    {
        id: "athina",
        name: { en: "Athina Chitou", gr: "Αθηνά Χήτου" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "aikaterini",
        name: { en: "Aikaterini Kalliopi Koulouri", gr: "Αικατερίνη Καλλιόπη Κουλούρη" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "anastasia",
        // Please double-check the spelling of this surname.
        name: { en: "Anastasia Salvattorou", gr: "Αναστασία Σαλβαττώρου" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "ourania",
        name: { en: "Ourania Vasilaki", gr: "Ουρανία Βασιλάκη" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "aimilia",
        name: { en: "Aimilia Vasilaki", gr: "Αιμιλία Βασιλάκη" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "vasileia",
        name: { en: "Vasileia Kountoura", gr: "Βασίλεια Κουντουρά" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    },
    {
        id: "evdokia",
        name: { en: "Evdokia Jacqueline Karydi Skiadopoulou", gr: "Ευδοκία Ζακελίν Καρύδη Σκιαδοπούλου" },
        role: { en: "Journalism team", gr: "Δημοσιογραφική ομάδα" },
        image: ""
    }
];

/* --------------------------------------------------------------------------
   ARTICLES
   Copy one { ... } block, paste it at the top of the list, and change it.
   Required: id, date, issue, topic, title.
   Optional: author, featured, type: "editorial", quote, image, imageAlt,
             caption, credit, excerpt, body, draft.
   - id       : short, unique, no spaces. It becomes the page address.
   - date     : "YYYY-MM-DD". A future date hides the article until that day.
   - issue    : the id of the issue it belongs to (see ISSUES above).
   - topic    : one of the section keys above (opening, interviews, environment …).
   - featured : true puts it in the big lead spot on the home page.
   - type     : "editorial" shows it in the Editorial band (with `quote`).
   - draft    : true hides it without deleting it.
   - image    : the main photo, e.g. "images/christmas-tree.jpg".
                Landscape photos about 1600 px wide work best.
   - imageAlt : a short description of the photo, for people who can't see it.
   - caption  : a line shown under the photo on the article page.
   - credit   : who took the photo, e.g. { en: "Athina Chitou", gr: "Αθηνά Χήτου" }.
   - body     : a list of paragraphs. Start a line with "## " for a
                subheading, or "> " for a quote. To put a photo between
                paragraphs, write a line like this:
                "![Caption under the photo](images/my-photo.jpg)"
   English (en) or Greek (gr) can be left out of any field; the other
   language is shown instead.
   -------------------------------------------------------------------------- */
window.ARTICLES = [
    {
        id: "christmas-environmental-bomb",
        date: "2026-12-04",
        issue: "christmas-2026",
        topic: "environment",
        author: "athina",
        featured: true,
        image: "",          // e.g. "images/christmas-tree.jpg"
        imageAlt: { en: "", gr: "" },
        caption: { en: "", gr: "" },
        credit: { en: "", gr: "" },
        title: {
            en: "Christmas is an environmental time bomb",
            gr: "Τα Χριστούγεννα είναι μια περιβαλλοντική βόμβα"
        },
        excerpt: {
            en: "The tree in your living room, the toys beneath it and the festive table all have a hidden cost for the environment.",
            gr: "Το δέντρο στο σαλόνι σας, τα παιχνίδια κάτω από αυτό και το γιορτινό τραπέζι έχουν ένα κρυφό κόστος για το περιβάλλον."
        },
        body: {
            en: [
                "However joyful this holiday may be, the dazzling decorations and expensive presents distract us from the real problems. While we live through one of the brightest celebrations of the year and feel the magic of Christmas, the environment is suffering from a different kind of “magic”: that of pollution and destruction…",
                "But let’s start from the beginning. The tree standing in your living room is not as innocent as you think. On average, natural and artificial Christmas trees together emit 43.5 kilos of CO2. And if we consider that many families buy a new tree every year and throw it in the rubbish at the end of the holidays, the scale of the pollution should not surprise us. Think about how many of these trees end up in landfill and you will understand exactly how big the problem is. Besides, plastic is made from fossil fuels.",
                "Another “hidden” environmental threat is children’s toys: according to research by Toy Industries of Europe, around 80% of them do not meet safety standards. “Slime” products, which children especially love, contain boron, a chemical linked to reproductive problems. In fact, the amount of boron was found to be 13 times higher than the legal limit.",
                "Finally, the food waste over Christmas is worth noting. According to a 2022 study by the French Agency for Ecological Transition, 83% of holiday meals are prepared in excessive quantities. Meat consumption, in other words, rises enormously, with serious consequences for the environment. Overall, livestock farming is responsible for almost 15% of greenhouse gas emissions worldwide.",
                "With all this in mind, try to enjoy the holidays while respecting the environment, which is the “home” of us all. And don’t forget… nature loves all of us. Let’s do the same for it!"
            ],
            gr: [
                "Όσο χαρούμενη και αν είναι αυτή η γιορτή, οι φανταχτεροί στολισμοί και τα ακριβά δώρα μάς αποπροσανατολίζουν από τα πραγματικά προβλήματα. Μολονότι βιώνουμε μια από τις πιο λαμπρές γιορτές και νιώθουμε τη μαγεία των Χριστουγέννων, το περιβάλλον υποφέρει από μια άλλη «μαγεία», αυτή της μόλυνσης και της καταστροφής…",
                "Ας τα πάρουμε, όμως, από την αρχή. Το δέντρο που στέκεται στο σαλόνι σας δεν είναι τόσο αθώο όσο νομίζετε. Κατά μέσον όρο, τα φυσικά χριστουγεννιάτικα δέντρα, αλλά και τα τεχνητά δέντρα, εκπέμπουν από κοινού 43.5 κιλά CO2. Αν σκεφτούμε, μάλιστα, ότι πολλές οικογένειες αγοράζουν ένα καινούριο δέντρο κάθε χρόνο και το πετούν, στο τέλος των γιορτών στα σκουπίδια, τότε δεν θα πρέπει να μας εκπλήσσει το μέγεθος της μόλυνσης. Αναλογιστείτε πόσα τέτοια δέντρα καταλήγουν στις χωματερές και θα καταλάβετε, ακριβώς, το μέγεθος του προβλήματος. Εξάλλου, το πλαστικό κατασκευάζεται από ορυκτά καύσιμα.",
                "Μια άλλη «κρυφή», επίσης, περιβαλλοντική απειλή είναι τα παιδικά παιχνίδια, γιατί σύμφωνα με μια έρευνα της Toy Industries of Europe, περίπου το 80% αυτών δεν πληροί τα πρότυπα ασφαλείας. Τα προϊόντα «λάσπης», τα οποία αγαπούν, ιδιαίτερα, τα παιδιά, περιέχουν βόριο, ένα χημικό που συνδέεται με αναπαραγωγικά προβλήματα. Μάλιστα, η ποσότητα του βορίου διαπιστώθηκε ότι είναι 13 φορές μεγαλύτερη από την επιτρεπτή, σύμφωνα με τον νόμο.",
                "Τέλος, αξιοσημείωτη είναι η σπατάλη φαγητού κατά τη διάρκεια των Χριστουγέννων. Σύμφωνα με μελέτη της Γαλλικής Υπηρεσίας Οικολογικής Μετάβασης του 2022, το 83% των γευμάτων παρασκευάζονται σε υπερβολικές ποσότητες κατά τις γιορτές. Η κατανάλωση, δηλαδή, του κρέατος αυξάνεται τρομερά, επιφέροντας σοβαρές επιπτώσεις στο περιβάλλον. Συνολικά, η κτηνοτροφία ευθύνεται για το 15%, σχεδόν, των εκπομπών αερίου του θερμοκηπίου σε παγκόσμιο επίπεδο.",
                "Έχοντας υπόψη σας όλα αυτά, προσπαθήστε να χαρείτε τις γιορτές, σεβόμενοι το περιβάλλον, το οποίο είναι το «σπίτι» όλων μας. Και μην ξεχνάτε… η φύση μας αγαπά όλους. Ας κάνουμε το ίδιο και εμείς για αυτήν!"
            ]
        }
    },
    {
        id: "overconsume-christmas-is-coming",
        date: "2026-12-04",
        issue: "christmas-2026",
        topic: "opinion",
        author: "athina",
        title: {
            en: "Overconsume! Christmas is coming!",
            gr: "Υπερκαταναλώστε! Έρχονται Χριστούγεννα!"
        },
        excerpt: {
            en: "Behind the joyful atmosphere of the holidays lurks our desire to consume.",
            gr: "Πίσω από τη χαρμόσυνη ατμόσφαιρα των γιορτών υποβόσκει η επιθυμία μας για κατανάλωση."
        },
        body: {
            en: [
                "The Christmas and New Year holidays are here! For many, it is the most wonderful time of the year! The shops put on their festive best! Shop windows are enlisted to lure would-be customers! Christmas melodies draw our ears like magnets! A walk through the decorated streets can lift our mood!",
                "Yet behind the joyful atmosphere lurks our desire to consume since, for better or worse, the holidays are tied to it. Indeed, this is no simple matter. The phenomenon of overconsumption lets no one escape. Because people express their love for others by exchanging gifts, and because advertising keeps them informed about the products on the market, they become consumers with needs that are, for the most part, artificial.",
                "In this way they promote material happiness, judging others by the material goods they own. They do not even hesitate to rate gifts by how much they cost: the more expensive a gift, the more important they consider it. The result is stress, disappointment and a sense of inferiority.",
                "At such a joyful celebration, we must learn to see the people around us with our hearts. It is important not to forget our humanity!"
            ],
            gr: [
                "Οι διακοπές των Χριστουγέννων και της Πρωτοχρονιάς έφτασαν! Για πολλούς είναι η ωραιότερη εποχή του χρόνου! Η αγορά φορά τα γιορτινά της! Οι βιτρίνες των καταστημάτων επιστρατεύονται για την προσέλκυση των επίδοξων πελατών! Χριστουγεννιάτικες μελωδίες μαγνητίζουν τα αυτιά μας! Μια βόλτα στους στολισμένους δρόμους μπορεί να φτιάξει τη διάθεσή μας!",
                "Όμως, πίσω από τη χαρμόσυνη ατμόσφαιρα υποβόσκει η επιθυμία μας για κατανάλωση, αφού, καλώς ή κακώς, οι γιορτές συνδέονται με αυτή. Μάλιστα, θα λέγαμε ότι δεν πρόκειται για κάτι απλό. Το φαινόμενο του υπερκαταναλωτισμού δεν επιτρέπει σε κανέναν να ξεφύγει από αυτό. Έτσι, επειδή οι άνθρωποι εκφράζουν την αγάπη τους στους άλλους με την ανταλλαγή δώρων και μέσω της διαφήμισης, ενημερώνονται για τα προϊόντα που κυκλοφορούν στην αγορά, γίνονται καταναλωτές με πλασματικές, κυρίως, ανάγκες.",
                "Με αυτόν τον τρόπο προωθούν τον υλικό ευδαιμονισμό, κρίνοντας τους άλλους βάσει των υλικών αγαθών που διαθέτουν. Μάλιστα, δεν διστάζουν να αξιολογούν τα δώρα ανάλογα με το κόστος τους. Όσο πιο ακριβό είναι ένα δώρο τόσο πιο σημαντικό το θεωρούν. Αποτέλεσμα αυτού είναι το άγχος, η απογοήτευση, το αίσθημα κατωτερότητας.",
                "Σε μια τόσο χαρούμενη γιορτή πρέπει να μάθουμε να βλέπουμε τον διπλανό μας με την καρδιά μας. Είναι σημαντικό να μην ξεχνάμε την ανθρωπιά μας!"
            ]
        }
    }
];
