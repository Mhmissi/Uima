// Shopping cart
let cart = JSON.parse(localStorage.getItem('uima_cart') || '[]');

// DOM elements
let hamburger, navMenu, productsGrid, cartModal, cartItems, cartTotal, cartCount, closeModal, cartIcon;

// Add checkout modal logic
let checkoutModal, checkoutForm, checkoutName, checkoutAddress, checkoutPhone, checkoutConfirm;

// Translation system
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.products': 'Products',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'nav.login': 'Login',
        'nav.cart': 'Cart',
        
        // Homepage
        'hero.title': 'Artisan Woodcraft from Aindrahem',
        'hero.subtitle': 'Discover the timeless beauty of handcrafted wooden treasures and natural products from the heart of Tunisia',
        'hero.explore': 'Explore Collection',
        'hero.story': 'Our Story',
        'welcome.title': 'Welcome to UIMA',
        'welcome.text': 'Where tradition meets contemporary elegance. Our handcrafted pieces bring the authentic spirit of Tunisian craftsmanship to your home.',
        'categories.title': 'Our Collections',
        'categories.subtitle': 'Explore our carefully curated categories of artisan craftsmanship',
        'category.woodcraft': 'Woodcraft',
        'category.woodcraft.desc': 'Hand-carved wooden treasures crafted with precision and care',
        'category.natural': 'Natural Products',
        'category.natural.desc': 'Pure and organic essentials sourced from nature\'s bounty',
        'category.traditional': 'Traditional',
        'category.traditional.desc': 'Heritage craftsmanship passed down through generations',
        'featured.title': 'Featured Products',
        'featured.subtitle': 'Discover our most popular handcrafted pieces',
        'view.all': 'View All Products',
        'about.title': 'Our Story',
        'about.text1': 'UIMA represents the finest tradition of Tunisian craftsmanship, bringing you authentic woodcraft and natural products from the beautiful region of Aindrahem. Each piece tells a story of heritage, skill, and dedication to preserving traditional techniques while embracing modern elegance.',
        'about.text2': 'Our artisans work with locally sourced materials, creating pieces that are not only beautiful but also sustainable and meaningful. From hand-carved wooden items to natural products, every creation reflects the rich cultural heritage of Tunisia.',
        'learn.more': 'Learn More',
        'values.title': 'Why Choose UIMA',
        'values.subtitle': 'Our commitment to quality, tradition, and sustainability',
        'value.handcrafted.title': 'Handcrafted Excellence',
        'value.handcrafted.desc': 'Every piece is carefully crafted by skilled artisans using traditional techniques',
        'value.sustainable.title': 'Sustainable Materials',
        'value.sustainable.desc': 'We use locally sourced, eco-friendly materials to minimize our environmental impact',
        'value.heritage.title': 'Cultural Heritage',
        'value.heritage.desc': 'Each creation preserves and celebrates the rich cultural heritage of Tunisia',
        
        // Products
        'products.title': 'Our Products',
        'products.subtitle': 'Discover our handcrafted treasures',
        'add.to.cart': 'Add to Cart',
        'out.of.stock': 'Out of Stock',
        'price': 'Price',
        'currency': 'TND',
        
        // Cart
        'cart.title': 'Shopping Cart',
        'cart.empty': 'Your cart is empty',
        'cart.total': 'Total',
        'cart.checkout': 'Checkout',
        'cart.remove': 'Remove',
        
        // Forms
        'form.name': 'Name',
        'form.email': 'Email',
        'form.password': 'Password',
        'form.address': 'Address',
        'form.phone': 'Phone',
        'form.subject': 'Subject',
        'form.message': 'Message',
        'form.send': 'Send',
        'form.save': 'Save',
        'form.cancel': 'Cancel',
        'form.submit': 'Submit',
        
        // Login
        'login.title': 'Sign In',
        'signup.title': 'Sign Up',
        'login.switch': 'Don\'t have an account?',
        'signup.switch': 'Already have an account?',
        'login.switch.link': 'Sign up',
        'signup.switch.link': 'Sign in',
        
        // Footer
        'footer.description': 'Artisan woodcraft and natural products from the heart of Tunisia.',
        'footer.quickLinks': 'Quick Links',
        'footer.categories': 'Categories',
        'footer.copyright': '© 2024 UIMA. All rights reserved. Crafted with love in Aindrahem, Tunisia by Mohamed Hmissi.',
        
        // About page
        'about.story': 'Our Story',
        'about.subtitle': 'The heritage and craftsmanship behind UIMA',
        'about.heritage': 'Our Heritage',
        'about.heritage.p1': 'UIMA represents the finest tradition of Tunisian craftsmanship, bringing you authentic woodcraft and natural products from the beautiful region of Aindrahem. Each piece tells a story of heritage, skill, and dedication to preserving traditional techniques while embracing modern elegance.',
        'about.heritage.p2': 'Our artisans work with locally sourced materials, creating pieces that are not only beautiful but also sustainable and meaningful. From hand-carved wooden items to natural products, every creation reflects the rich cultural heritage of Tunisia.',
        'about.heritage.p3': 'Founded in the heart of Aindrahem, our workshop has been a center of traditional craftsmanship for generations. We take pride in maintaining the highest standards of quality while supporting local artisans and preserving their invaluable skills.',
        'about.stats.tradition': 'Years of Tradition',
        'about.stats.handcrafted': 'Handcrafted',
        'about.stats.local': 'Local',
        'about.stats.materials': 'Materials',
        'about.stats.families': 'Artisan Families',
        'about.values': 'Our Values',
        'about.values.sustainability': 'Sustainability',
        'about.values.sustainability.desc': 'We use only locally sourced, sustainable materials and eco-friendly production methods to minimize our environmental impact.',
        'about.values.craftsmanship': 'Traditional Craftsmanship',
        'about.values.craftsmanship.desc': 'Every piece is handcrafted using traditional techniques passed down through generations of skilled artisans.',
        'about.values.community': 'Community Support',
        'about.values.community.desc': 'We support local artisan families and contribute to the preservation of traditional Tunisian crafts.',
        'about.values.quality': 'Quality Excellence',
        'about.values.quality.desc': 'Each product undergoes rigorous quality control to ensure it meets our high standards of excellence.',
        'about.process': 'Our Process',
        'about.process.selection': 'Material Selection',
        'about.process.selection.desc': 'We carefully select the finest local woods and natural materials from sustainable sources.',
        'about.process.crafting': 'Traditional Crafting',
        'about.process.crafting.desc': 'Skilled artisans use traditional tools and techniques to shape and carve each piece by hand.',
        'about.process.quality': 'Quality Control',
        'about.process.quality.desc': 'Every finished product is inspected to ensure it meets our exacting quality standards.',
        'about.process.packaging': 'Careful Packaging',
        'about.process.packaging.desc': 'Products are carefully packaged to preserve their beauty during shipping to your home.',
        
        // Categories
        'categories.woodcraft': 'Woodcraft',
        'categories.natural': 'Natural Products',
        'categories.traditional': 'Traditional Items',
        'categories.all': 'All Products',
        
        // Contact page
        'contact.title': 'Contact Us - UIMA Artisan Woodcraft & Natural Products',
        'contact.getInTouch': 'Get in Touch',
        'contact.subtitle': 'We\'d love to hear from you',
        'contact.connect': 'Connect with UIMA',
        'contact.location': 'Location',
        'contact.location.desc': 'Visit our workshop and see our artisans at work',
        'contact.email': 'Email',
        'contact.email.desc': 'We respond within 24 hours',
        'contact.phone': 'Phone',
        'contact.phone.desc': 'Available 24h/24 and 7j/7',
        'contact.instagram': 'Instagram',
        'contact.instagram.desc': 'Follow us for latest updates and behind-the-scenes',
        'contact.facebook': 'Facebook',
        'contact.facebook.desc': 'Connect with our community',
        'contact.hours': 'Business Hours',
        'contact.hours.weekdays': 'Disponible 24h/24 et 7j/7',
        'contact.hours.saturday': '',
        'contact.sendMessage': 'Send us a Message',
        'contact.form.name': 'Your Name',
        'contact.form.email': 'Your Email',
        'contact.form.subject': 'Subject',
        'contact.form.message': 'Your Message',
        'contact.form.send': 'Send Message',
        'contact.faq.title': 'Frequently Asked Questions',
        'contact.faq.shipping.question': 'How long does shipping take?',
        'contact.faq.shipping.answer': 'Shipping typically takes 5-7 business days within Tunisia and 10-14 days for international orders. We carefully package each item to ensure safe delivery.',
        'contact.faq.sustainable.question': 'Are your products sustainable?',
        'contact.faq.sustainable.answer': 'Yes! All our products are made from locally sourced, sustainable materials. We use traditional techniques that have minimal environmental impact.',
        'contact.faq.workshop.question': 'Can I visit your workshop?',
        'contact.faq.workshop.answer': 'Absolutely! We welcome visitors to our workshop in Aindrahem. Please contact us in advance to schedule a visit and see our artisans at work.',
        'contact.faq.custom.question': 'Do you offer custom orders?',
        'contact.faq.custom.answer': 'Yes, we love creating custom pieces! Contact us with your requirements and we\'ll work with you to create something truly special.',
        'contact.faq.payment.question': 'What payment methods do you accept?',
        'contact.faq.payment.answer': 'We accept E-DINAR and payment on delivery (Tunisia only).',
        'contact.faq.international.question': 'Do you ship internationally?',
        'contact.faq.international.answer': 'Yes, we ship worldwide! We carefully package each item and provide tracking information for all international shipments.',
        'contact.findUs': 'Find Us',
        'contact.map.desc1': 'Our workshop is located in the heart of Aindrahem, where traditional craftsmanship meets modern elegance.',
        'contact.map.desc2': 'Come visit us and experience the beauty of Tunisian woodcraft firsthand.',
        
        // Language switcher
        'language.en': 'English',
        'language.fr': 'French',
        'language.ar': 'العربية',
        
        // Checkout
        'checkout.title': 'Checkout',
        'checkout.payment.label': 'Payment Method',
        'checkout.payment.edinar': 'E-DINAR',
        'checkout.payment.delivery': 'Payment on Delivery',
        'checkout.placeOrder': 'Place Order'
    },
    
    fr: {
        // Navigation
        'nav.home': 'Accueil',
        'nav.products': 'Produits',
        'nav.about': 'À propos',
        'nav.contact': 'Contact',
        'nav.login': 'Connexion',
        'nav.cart': 'Panier',
        
        // Homepage
        'hero.title': 'Artisanat en Bois d\'Aindrahem',
        'hero.subtitle': 'Découvrez la beauté intemporelle des trésors en bois artisanaux et des produits naturels du cœur de la Tunisie',
        'hero.explore': 'Explorer la Collection',
        'hero.story': 'Notre Histoire',
        'welcome.title': 'Bienvenue chez UIMA',
        'welcome.text': 'Où la tradition rencontre l\'élégance contemporaine. Nos pièces artisanales apportent l\'esprit authentique de l\'artisanat tunisien dans votre maison.',
        'categories.title': 'Nos Collections',
        'categories.subtitle': 'Explorez nos catégories soigneusement sélectionnées d\'artisanat',
        'category.woodcraft': 'Artisanat en Bois',
        'category.woodcraft.desc': 'Trésors en bois sculptés à la main avec précision et soin',
        'category.natural': 'Produits Naturels',
        'category.natural.desc': 'Essentiels purs et biologiques provenant des richesses de la nature',
        'category.traditional': 'Traditionnel',
        'category.traditional.desc': 'Artisanat du patrimoine transmis de génération en génération',
        'featured.title': 'Produits Vedettes',
        'featured.subtitle': 'Découvrez nos pièces artisanales les plus populaires',
        'view.all': 'Voir Tous les Produits',
        'about.title': 'Notre Histoire',
        'about.text1': 'UIMA représente la plus fine tradition de l\'artisanat tunisien, vous apportant des produits en bois authentiques et des produits naturels de la belle région d\'Aindrahem. Chaque pièce raconte une histoire de patrimoine, de compétence et de dévouement à la préservation des techniques traditionnelles tout en embrassant l\'élégance moderne.',
        'about.text2': 'Nos artisans travaillent avec des matériaux d\'origine locale, créant des pièces qui ne sont pas seulement belles mais aussi durables et significatives. Des articles en bois sculptés à la main aux produits naturels, chaque création reflète le riche patrimoine culturel de la Tunisie.',
        'learn.more': 'En Savoir Plus',
        'values.title': 'Pourquoi Choisir UIMA',
        'values.subtitle': 'Notre engagement envers la qualité, la tradition et la durabilité',
        'value.handcrafted.title': 'Excellence Artisanale',
        'value.handcrafted.desc': 'Chaque pièce est soigneusement fabriquée par des artisans qualifiés utilisant des techniques traditionnelles',
        'value.sustainable.title': 'Matériaux Durables',
        'value.sustainable.desc': 'Nous utilisons des matériaux écologiques d\'origine locale pour minimiser notre impact environnemental',
        'value.heritage.title': 'Patrimoine Culturel',
        'value.heritage.desc': 'Chaque création préserve et célèbre le riche patrimoine culturel de la Tunisie',
        
        // Products
        'products.title': 'Nos Produits',
        'products.subtitle': 'Découvrez nos trésors artisanaux',
        'add.to.cart': 'Ajouter au Panier',
        'out.of.stock': 'Rupture de Stock',
        'price': 'Prix',
        'currency': 'TND',
        
        // Cart
        'cart.title': 'Panier d\'Achat',
        'cart.empty': 'Votre panier est vide',
        'cart.total': 'Total',
        'cart.checkout': 'Commander',
        'cart.remove': 'Supprimer',
        
        // Forms
        'form.name': 'Nom',
        'form.email': 'Email',
        'form.password': 'Mot de passe',
        'form.address': 'Adresse',
        'form.phone': 'Téléphone',
        'form.subject': 'Sujet',
        'form.message': 'Message',
        'form.send': 'Envoyer',
        'form.save': 'Sauvegarder',
        'form.cancel': 'Annuler',
        'form.submit': 'Soumettre',
        
        // Login
        'login.title': 'Se Connecter',
        'signup.title': 'S\'inscrire',
        'login.switch': 'Vous n\'avez pas de compte ?',
        'signup.switch': 'Vous avez déjà un compte ?',
        'login.switch.link': 'S\'inscrire',
        'signup.switch.link': 'Se connecter',
        
        // Footer
        'footer.description': 'Artisanat en bois et produits naturels du cœur de la Tunisie.',
        'footer.quickLinks': 'Liens Rapides',
        'footer.categories': 'Catégories',
        'footer.copyright': '© 2024 UIMA. Tous droits réservés. Créé avec amour à Aindrahem, Tunisie par Mohamed Hmissi.',
        
        // About page
        'about.story': 'Notre Histoire',
        'about.subtitle': 'L\'héritage et l\'artisanat derrière UIMA',
        'about.heritage': 'Notre Héritage',
        'about.heritage.p1': 'UIMA représente la plus fine tradition de l\'artisanat tunisien, vous apportant des produits en bois authentiques et des produits naturels de la belle région d\'Aindrahem. Chaque pièce raconte une histoire de patrimoine, de compétence et de dévouement à la préservation des techniques traditionnelles tout en embrassant l\'élégance moderne.',
        'about.heritage.p2': 'Nos artisans travaillent avec des matériaux d\'origine locale, créant des pièces qui ne sont pas seulement belles mais aussi durables et significatives. Des articles en bois sculptés à la main aux produits naturels, chaque création reflète le riche patrimoine culturel de la Tunisie.',
        'about.heritage.p3': 'Fondé au cœur d\'Aindrahem, notre atelier a été un centre d\'artisanat traditionnel pendant des générations. Nous sommes fiers de maintenir les plus hauts standards de qualité tout en soutenant les artisans locaux et en préservant leurs compétences inestimables.',
        'about.stats.tradition': 'Années de Tradition',
        'about.stats.handcrafted': 'Fait à la Main',
        'about.stats.local': 'Local',
        'about.stats.materials': 'Matériaux',
        'about.stats.families': 'Familles d\'Artisans',
        'about.values': 'Nos Valeurs',
        'about.values.sustainability': 'Durabilité',
        'about.values.sustainability.desc': 'Nous utilisons uniquement des matériaux durables d\'origine locale et des méthodes de production écologiques pour minimiser notre impact environnemental.',
        'about.values.craftsmanship': 'Artisanat Traditionnel',
        'about.values.craftsmanship.desc': 'Chaque pièce est fabriquée à la main en utilisant des techniques traditionnelles transmises de génération en génération d\'artisans qualifiés.',
        'about.values.community': 'Soutien Communautaire',
        'about.values.community.desc': 'Nous soutenons les familles d\'artisans locaux et contribuons à la préservation de l\'artisanat traditionnel tunisien.',
        'about.values.quality': 'Excellence Qualité',
        'about.values.quality.desc': 'Chaque produit subit un contrôle qualité rigoureux pour s\'assurer qu\'il répond à nos hauts standards d\'excellence.',
        'about.process': 'Notre Processus',
        'about.process.selection': 'Sélection des Matériaux',
        'about.process.selection.desc': 'Nous sélectionnons soigneusement les meilleurs bois locaux et matériaux naturels de sources durables.',
        'about.process.crafting': 'Artisanat Traditionnel',
        'about.process.crafting.desc': 'Des artisans qualifiés utilisent des outils et techniques traditionnels pour façonner et sculpter chaque pièce à la main.',
        'about.process.quality': 'Contrôle Qualité',
        'about.process.quality.desc': 'Chaque produit fini est inspecté pour s\'assurer qu\'il répond à nos standards de qualité exigeants.',
        'about.process.packaging': 'Emballage Soigneux',
        'about.process.packaging.desc': 'Les produits sont soigneusement emballés pour préserver leur beauté pendant l\'expédition vers votre maison.',
        
        // Categories
        'categories.woodcraft': 'Artisanat en Bois',
        'categories.natural': 'Produits Naturels',
        'categories.traditional': 'Articles Traditionnels',
        'categories.all': 'Tous les Produits',
        
        // Contact page
        'contact.title': 'Contactez-nous - UIMA Artisanat en Bois & Produits Naturels',
        'contact.getInTouch': 'Contactez-nous',
        'contact.subtitle': 'Nous aimerions avoir de vos nouvelles',
        'contact.connect': 'Connectez-vous avec UIMA',
        'contact.location': 'Localisation',
        'contact.location.desc': 'Visitez notre atelier et voyez nos artisans au travail',
        'contact.email': 'Email',
        'contact.email.desc': 'Nous répondons sous 24 heures',
        'contact.phone': 'Téléphone',
        'contact.phone.desc': 'Disponible Lun-Ven, 9h-18h (heure de Tunisie)',
        'contact.instagram': 'Instagram',
        'contact.instagram.desc': 'Suivez-nous pour les dernières nouvelles et les coulisses',
        'contact.facebook': 'Facebook',
        'contact.facebook.desc': 'Connectez-vous avec notre communauté',
        'contact.hours': 'Heures d\'Ouverture',
        'contact.hours.weekdays': 'Lundi - Vendredi : 9h00 - 18h00',
        'contact.hours.saturday': 'Samedi : 9h00 - 14h00',
        'contact.sendMessage': 'Envoyez-nous un Message',
        'contact.form.name': 'Votre Nom',
        'contact.form.email': 'Votre Email',
        'contact.form.subject': 'Sujet',
        'contact.form.message': 'Votre Message',
        'contact.form.send': 'Envoyer le Message',
        'contact.faq.title': 'Questions Fréquemment Posées',
        'contact.faq.shipping.question': 'Combien de temps prend la livraison ?',
        'contact.faq.shipping.answer': 'La livraison prend généralement 5-7 jours ouvrables en Tunisie et 10-14 jours pour les commandes internationales. Nous emballons soigneusement chaque article pour assurer une livraison sûre.',
        'contact.faq.sustainable.question': 'Vos produits sont-ils durables ?',
        'contact.faq.sustainable.answer': 'Oui ! Tous nos produits sont fabriqués à partir de matériaux durables d\'origine locale. Nous utilisons des techniques traditionnelles qui ont un impact environnemental minimal.',
        'contact.faq.workshop.question': 'Puis-je visiter votre atelier ?',
        'contact.faq.workshop.answer': 'Absolument ! Nous accueillons les visiteurs dans notre atelier à Aindrahem. Veuillez nous contacter à l\'avance pour planifier une visite et voir nos artisans au travail.',
        'contact.faq.custom.question': 'Proposez-vous des commandes personnalisées ?',
        'contact.faq.custom.answer': 'Oui, nous adorons créer des pièces personnalisées ! Contactez-nous avec vos exigences et nous travaillerons avec vous pour créer quelque chose de vraiment spécial.',
        'contact.faq.payment.question': 'Quels modes de paiement acceptez-vous ?',
        'contact.faq.payment.answer': 'Nous acceptons E-DINAR et le paiement à la livraison en Tunisie.',
        'contact.faq.international.question': 'Livrez-vous à l\'international ?',
        'contact.faq.international.answer': 'Oui, nous livrons dans le monde entier ! Nous emballons soigneusement chaque article et fournissons des informations de suivi pour tous les envois internationaux.',
        'contact.findUs': 'Trouvez-nous',
        'contact.map.desc1': 'Notre atelier est situé au cœur d\'Aindrahem, où l\'artisanat traditionnel rencontre l\'élégance moderne.',
        'contact.map.desc2': 'Venez nous rendre visite et découvrez la beauté de l\'artisanat tunisien de première main.',
        
        // Language switcher
        'language.en': 'English',
        'language.fr': 'Français',
        'language.ar': 'العربية',
        
        // Checkout
        'checkout.title': 'Paiement',
        'checkout.payment.label': 'Méthode de paiement',
        'checkout.payment.edinar': 'E-DINAR',
        'checkout.payment.delivery': 'Paiement à la livraison',
        'checkout.placeOrder': 'Passer la commande'
    },
    
    ar: {
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.products': 'المنتجات',
        'nav.about': 'من نحن',
        'nav.contact': 'اتصل بنا',
        'nav.login': 'تسجيل الدخول',
        'nav.cart': 'السلة',
        
        // Homepage
        'hero.title': 'الحرف اليدوية الخشبية من عين دراهم',
        'hero.subtitle': 'اكتشف الجمال الخالد للكنوز الخشبية المصنوعة يدوياً والمنتجات الطبيعية من قلب تونس',
        'hero.explore': 'استكشف المجموعة',
        'hero.story': 'قصتنا',
        'welcome.title': 'مرحباً بك في UIMA',
        'welcome.text': 'حيث تلتقي التقاليد بالأناقة المعاصرة. قطعنا المصنوعة يدوياً تجلب الروح الأصيلة للحرف التونسية إلى منزلك.',
        'categories.title': 'مجموعاتنا',
        'categories.subtitle': 'استكشف فئاتنا المختارة بعناية من الحرف اليدوية',
        'category.woodcraft': 'الحرف الخشبية',
        'category.woodcraft.desc': 'كنوز خشبية منحوتة يدوياً بدقة وعناية',
        'category.natural': 'المنتجات الطبيعية',
        'category.natural.desc': 'الضروريات النقية والعضوية من خيرات الطبيعة',
        'category.traditional': 'التقليدي',
        'category.traditional.desc': 'الحرف اليدوية التراثية الموروثة عبر الأجيال',
        'featured.title': 'المنتجات المميزة',
        'featured.subtitle': 'اكتشف قطعنا الحرفية الأكثر شعبية',
        'view.all': 'عرض جميع المنتجات',
        'about.title': 'قصتنا',
        'about.text1': 'تمثل UIMA أرقى تقاليد الحرف التونسية، حيث تجلب لك المنتجات الخشبية الأصيلة والمنتجات الطبيعية من المنطقة الجميلة عين دراهم. كل قطعة تحكي قصة تراث ومهارة وتفانٍ في الحفاظ على التقنيات التقليدية مع احتضان الأناقة الحديثة.',
        'about.text2': 'يعمل حرفيونا مع المواد المحلية، ويخلقون قطعاً ليست جميلة فحسب بل مستدامة وذات معنى أيضاً. من العناصر الخشبية المنحوتة يدوياً إلى المنتجات الطبيعية، كل إبداع يعكس التراث الثقافي الغني لتونس.',
        'learn.more': 'اعرف المزيد',
        'values.title': 'لماذا تختار UIMA',
        'values.subtitle': 'التزامنا بالجودة والتقاليد والاستدامة',
        'value.handcrafted.title': 'التميز الحرفي',
        'value.handcrafted.desc': 'كل قطعة مصنوعة بعناية من قبل حرفيين ماهرين باستخدام التقنيات التقليدية',
        'value.sustainable.title': 'المواد المستدامة',
        'value.sustainable.desc': 'نستخدم مواد محلية صديقة للبيئة لتقليل تأثيرنا البيئي',
        'value.heritage.title': 'التراث الثقافي',
        'value.heritage.desc': 'كل إبداع يحافظ ويحتفل بالتراث الثقافي الغني لتونس',
        
        // Products
        'products.title': 'منتجاتنا',
        'products.subtitle': 'اكتشف كنوزنا الحرفية',
        'add.to.cart': 'أضف إلى السلة',
        'out.of.stock': 'نفذت الكمية',
        'price': 'السعر',
        'currency': 'د.ت',
        
        // Cart
        'cart.title': 'سلة التسوق',
        'cart.empty': 'سلتك فارغة',
        'cart.total': 'المجموع',
        'cart.checkout': 'إتمام الطلب',
        'cart.remove': 'إزالة',
        
        // Forms
        'form.name': 'الاسم',
        'form.email': 'البريد الإلكتروني',
        'form.password': 'كلمة المرور',
        'form.address': 'العنوان',
        'form.phone': 'الهاتف',
        'form.subject': 'الموضوع',
        'form.message': 'الرسالة',
        'form.send': 'إرسال',
        'form.save': 'حفظ',
        'form.cancel': 'إلغاء',
        'form.submit': 'إرسال',
        
        // Login
        'login.title': 'تسجيل الدخول',
        'signup.title': 'إنشاء حساب',
        'login.switch': 'ليس لديك حساب؟',
        'signup.switch': 'لديك حساب بالفعل؟',
        'login.switch.link': 'إنشاء حساب',
        'signup.switch.link': 'تسجيل الدخول',
        
        // Footer
        'footer.description': 'الحرف الخشبية والمنتجات الطبيعية من قلب تونس.',
        'footer.quickLinks': 'روابط سريعة',
        'footer.categories': 'الفئات',
        'footer.copyright': '© 2024 UIMA. جميع الحقوق محفوظة. صنع بحب في عين دراهم، تونس بواسطة محمد حميسي.',
        
        // About page
        'about.story': 'قصتنا',
        'about.subtitle': 'التراث والحرف اليدوية وراء UIMA',
        'about.heritage': 'تراثنا',
        'about.heritage.p1': 'تمثل UIMA أرقى تقاليد الحرف التونسية، حيث تجلب لك المنتجات الخشبية الأصيلة والمنتجات الطبيعية من المنطقة الجميلة عين دراهم. كل قطعة تحكي قصة تراث ومهارة وتفانٍ في الحفاظ على التقنيات التقليدية مع احتضان الأناقة الحديثة.',
        'about.heritage.p2': 'يعمل حرفيونا مع المواد المحلية، ويخلقون قطعاً ليست جميلة فحسب بل مستدامة وذات معنى أيضاً. من العناصر الخشبية المنحوتة يدوياً إلى المنتجات الطبيعية، كل إبداع يعكس التراث الثقافي الغني لتونس.',
        'about.heritage.p3': 'تأسس في قلب عين دراهم، كان ورشنا مركزاً للحرف التقليدية لأجيال. نفخر بالحفاظ على أعلى معايير الجودة مع دعم الحرفيين المحليين والحفاظ على مهاراتهم الثمينة.',
        'about.stats.tradition': 'سنوات من التقاليد',
        'about.stats.handcrafted': 'مصنوع يدوياً',
        'about.stats.local': 'محلي',
        'about.stats.materials': 'المواد',
        'about.stats.families': 'عائلات الحرفيين',
        'about.values': 'قيمنا',
        'about.values.sustainability': 'الاستدامة',
        'about.values.sustainability.desc': 'نستخدم فقط المواد المحلية المستدامة وطرق الإنتاج الصديقة للبيئة لتقليل تأثيرنا البيئي.',
        'about.values.craftsmanship': 'الحرف التقليدية',
        'about.values.craftsmanship.desc': 'كل قطعة مصنوعة يدوياً باستخدام التقنيات التقليدية الموروثة عبر أجيال من الحرفيين المهرة.',
        'about.values.community': 'دعم المجتمع',
        'about.values.community.desc': 'ندعم عائلات الحرفيين المحليين ونساهم في الحفاظ على الحرف التونسية التقليدية.',
        'about.values.quality': 'التميز في الجودة',
        'about.values.quality.desc': 'كل منتج يخضع لمراقبة جودة صارمة لضمان تلبية معايير التميز العالية لدينا.',
        'about.process': 'عملية الإنتاج',
        'about.process.selection': 'اختيار المواد',
        'about.process.selection.desc': 'نختار بعناية أفضل الأخشاب المحلية والمواد الطبيعية من مصادر مستدامة.',
        'about.process.crafting': 'الحرف التقليدية',
        'about.process.crafting.desc': 'يستخدم الحرفيون المهرة الأدوات والتقنيات التقليدية لتشكيل ونحت كل قطعة يدوياً.',
        'about.process.quality': 'مراقبة الجودة',
        'about.process.quality.desc': 'كل منتج منتهي يتم فحصه لضمان تلبية معايير الجودة الصارمة لدينا.',
        'about.process.packaging': 'التعبئة الدقيقة',
        'about.process.packaging.desc': 'يتم تعبئة المنتجات بعناية للحفاظ على جمالها أثناء الشحن إلى منزلك.',
        
        // Categories
        'categories.woodcraft': 'الحرف الخشبية',
        'categories.natural': 'المنتجات الطبيعية',
        'categories.traditional': 'المنتجات التقليدية',
        'categories.all': 'جميع المنتجات',
        
        // Contact page
        'contact.title': 'اتصل بنا - UIMA الحرف الخشبية والمنتجات الطبيعية',
        'contact.getInTouch': 'تواصل معنا',
        'contact.subtitle': 'نود أن نسمع منك',
        'contact.connect': 'تواصل مع UIMA',
        'contact.location': 'الموقع',
        'contact.location.desc': 'زر ورشنا وشاهد حرفيينا في العمل',
        'contact.email': 'البريد الإلكتروني',
        'contact.email.desc': 'نرد خلال 24 ساعة',
        'contact.phone': 'الهاتف',
        'contact.phone.desc': 'متاحون 24/7',
        'contact.instagram': 'إنستغرام',
        'contact.instagram.desc': 'تابعنا للحصول على آخر التحديثات وخلف الكواليس',
        'contact.facebook': 'فيسبوك',
        'contact.facebook.desc': 'تواصل مع مجتمعنا',
        'contact.hours': 'ساعات العمل',
        'contact.hours.weekdays': 'متاحون 24/7',
        'contact.hours.saturday': '',
        'contact.sendMessage': 'أرسل لنا رسالة',
        'contact.form.name': 'اسمك',
        'contact.form.email': 'بريدك الإلكتروني',
        'contact.form.subject': 'الموضوع',
        'contact.form.message': 'رسالتك',
        'contact.form.send': 'إرسال الرسالة',
        'contact.faq.title': 'الأسئلة الشائعة',
        'contact.faq.shipping.question': 'كم من الوقت تستغرق الشحن؟',
        'contact.faq.shipping.answer': 'يستغرق الشحن عادة 5-7 أيام عمل في تونس و10-14 يوماً للطلبات الدولية. نحن نعبئ كل عنصر بعناية لضمان التسليم الآمن.',
        'contact.faq.sustainable.question': 'هل منتجاتكم مستدامة؟',
        'contact.faq.sustainable.answer': 'نعم! جميع منتجاتنا مصنوعة من مواد محلية مستدامة. نستخدم تقنيات تقليدية لها تأثير بيئي ضئيل.',
        'contact.faq.workshop.question': 'هل يمكنني زيارة ورشكم؟',
        'contact.faq.workshop.answer': 'بالتأكيد! نرحب بالزوار في ورشنا في عين دراهم. يرجى الاتصال بنا مسبقاً لجدولة زيارة ورؤية حرفيينا في العمل.',
        'contact.faq.custom.question': 'هل تقدمون طلبات مخصصة؟',
        'contact.faq.custom.answer': 'نعم، نحن نحب إنشاء قطع مخصصة! اتصل بنا بمتطلباتك وسنعمل معك لإنشاء شيء مميز حقاً.',
        'contact.faq.payment.question': 'ما هي طرق الدفع التي تقبلونها؟',
        'contact.faq.payment.answer': 'نقبل الدفع عبر E-DINAR والدفع عند التسليم (تونس فقط).',
        'contact.faq.international.question': 'هل تشحنون دولياً؟',
        'contact.faq.international.answer': 'نعم، نشحن في جميع أنحاء العالم! نعبئ كل عنصر بعناية ونوفر معلومات التتبع لجميع الشحنات الدولية.',
        'contact.findUs': 'اعثر علينا',
        'contact.map.desc1': 'ورشنا يقع في قلب عين دراهم، حيث يلتقي الحرف التقليدية بالأناقة الحديثة.',
        'contact.map.desc2': 'تعالوا لزيارتنا واختبروا جمال الحرف الخشبية التونسية مباشرة.',
        
        // Language switcher
        'language.en': 'English',
        'language.fr': 'Français',
        'language.ar': 'العربية',
        
        // Checkout
        'checkout.title': 'إتمام الشراء',
        'checkout.payment.label': 'طريقة الدفع',
        'checkout.payment.edinar': 'E-DINAR',
        'checkout.payment.delivery': 'الدفع عند التسليم',
        'checkout.placeOrder': 'تأكيد الطلب'
    }
};

// Current language (default: English)
let currentLanguage = localStorage.getItem('uima_language') || 'en';

// Translation function
function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

// Change language function
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('uima_language', lang);
    applyTranslations();
    
    // Update language switcher
    updateLanguageSwitcher();
    
    // Update document direction for Arabic
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    } else {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = lang;
    }
}

// Apply translations to the current page
function applyTranslations() {
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        element.textContent = t(key);
    });
    
    // Update placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        element.placeholder = t(key);
    });
    
    // Update titles
    document.querySelectorAll('[data-translate-title]').forEach(element => {
        const key = element.getAttribute('data-translate-title');
        element.title = t(key);
    });
    
    // Update alt texts
    document.querySelectorAll('[data-translate-alt]').forEach(element => {
        const key = element.getAttribute('data-translate-alt');
        element.alt = t(key);
    });
}

// Create language switcher
function createLanguageSwitcher() {
    const languageSwitcher = document.createElement('div');
    languageSwitcher.className = 'language-switcher';
    languageSwitcher.innerHTML = `
        <button class="language-btn" onclick="toggleLanguageMenu()">
            <span class="language-icon" style="display:inline-flex;align-items:center;justify-content:center;width:1.5em;height:1.5em;margin-right:0.4em;">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="11" cy="11" r="10" stroke="#8B4513" stroke-width="2" fill="none"/>
                  <ellipse cx="11" cy="11" rx="7" ry="10" stroke="#8B4513" stroke-width="2" fill="none"/>
                  <ellipse cx="11" cy="11" rx="10" ry="4" stroke="#8B4513" stroke-width="2" fill="none"/>
                </svg>
            </span>
            <span class="current-language">${t('language.' + currentLanguage)}</span>
            <span class="language-arrow">▼</span>
        </button>
        <div class="language-menu" id="language-menu">
            <div class="language-option" onclick="changeLanguage('en')">
                <span class="language-flag">🇺🇸</span>
                <span>${t('language.en')}</span>
            </div>
            <div class="language-option" onclick="changeLanguage('fr')">
                <span class="language-flag">🇫🇷</span>
                <span>${t('language.fr')}</span>
            </div>
            <div class="language-option" onclick="changeLanguage('ar')">
                <span class="language-flag">🇹🇳</span>
                <span>${t('language.ar')}</span>
            </div>
        </div>
    `;
    
    return languageSwitcher;
}

// Toggle language menu
function toggleLanguageMenu() {
    const menu = document.getElementById('language-menu');
    if (menu) {
        menu.classList.toggle('show');
    }
}

// Update language switcher display
function updateLanguageSwitcher() {
    const currentLangSpan = document.querySelector('.current-language');
    if (currentLangSpan) {
        currentLangSpan.textContent = t('language.' + currentLanguage);
    }
}

// Initialize language system
function initializeLanguageSystem() {
    // Add language switcher to navbar
    const navbar = document.querySelector('.nav-container');
    if (navbar) {
        const languageSwitcher = createLanguageSwitcher();
        navbar.appendChild(languageSwitcher);
    }
    
    // Apply initial translations
    applyTranslations();
    
    // Close language menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.language-switcher')) {
            const menu = document.getElementById('language-menu');
            if (menu) {
                menu.classList.remove('show');
            }
        }
    });
    
    // Set initial document direction
    if (currentLanguage === 'ar') {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    }
}

// Initialize DOM elements
function initializeElements() {
    hamburger = document.querySelector('.hamburger');
    navMenu = document.querySelector('.nav-menu');
    productsGrid = document.getElementById('products-grid');
    cartModal = document.getElementById('cart-modal');
    cartItems = document.getElementById('cart-items');
    cartTotal = document.getElementById('cart-total');
    cartCount = document.querySelector('.cart-count');
    closeModal = document.querySelector('.close');
    cartIcon = document.querySelector('.cart-icon');
    
    // Debug logging
    console.log('DOM Elements initialized:', {
        productsGrid: !!productsGrid,
        cartModal: !!cartModal,
        cartItems: !!cartItems,
        cartTotal: !!cartTotal,
        cartCount: !!cartCount
    });
}

// Get URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Mobile navigation toggle
function initializeNavigation() {
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}

// Load products with optional filtering
async function loadProducts(category = 'all') {
    console.log('Loading products for category:', category);
    if (!productsGrid) {
        console.error('Products grid not found!');
        return;
    }
    try {
        productsGrid.innerHTML = '';
        // Fetch products from Supabase
        let query = supabaseClient.from('products').select('*');
        if (category && category !== 'all') {
            query = query.eq('category', category);
        }
        const { data: products, error } = await query;
        if (error) throw error;
        if (!products || products.length === 0) {
            productsGrid.innerHTML = '<div class="no-products"><p>No products found in this category.</p></div>';
            return;
        }
        products.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card fade-in-up';
            productCard.setAttribute('data-product-id', product.id);
            let mainImage = product.image_url || (product.images && product.images.length ? product.images[0] : 'logo.jpeg');
            let galleryHtml = '';
            if (product.images && product.images.length > 1) {
                galleryHtml = `
                    <div class="product-gallery">
                        <img src="${mainImage}" alt="${product.name}" class="product-image main-gallery-image" data-product-id="${product.id}" onerror="this.src='logo.jpeg'">
                        <div class="gallery-thumbnails">
                            ${product.images.map((img, i) => `<img src="${img}" class="gallery-thumb" data-product-id="${product.id}" data-img-idx="${i}" style="max-width:40px;max-height:40px;cursor:pointer;margin:2px;border-radius:4px;${i===0?'border:2px solid #8B4513;':''}">`).join('')}
                        </div>
                    </div>
                `;
            } else {
                galleryHtml = `<img src="${mainImage}" alt="${product.name}" class="product-image" data-product-id="${product.id}" onerror="this.src='logo.jpeg'">`;
            }
            productCard.innerHTML = `
                ${galleryHtml}
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-actions">
                        <div class="product-price">${product.currency || 'TND'} ${Number(product.price).toFixed(2)}</div>
                        <button class="add-to-cart" onclick="addToCart('${product.id}')" ${product.inventory <= 0 ? 'disabled' : ''}>
                            ${product.inventory > 0 ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                    </div>
                </div>
            `;
            productCard.addEventListener('click', function(e) {
                if (
                  e.target.classList.contains('add-to-cart') ||
                  e.target.classList.contains('gallery-thumb')
                ) return;
                window.location.href = `product.html?id=${product.id}`;
            });
            productsGrid.appendChild(productCard);
        });
        productsGrid.addEventListener('click', function(e) {
            if (e.target.classList.contains('gallery-thumb')) {
                const productId = e.target.getAttribute('data-product-id');
                const imgIdx = parseInt(e.target.getAttribute('data-img-idx'));
                const product = products.find(p => p.id == productId);
                if (!product || !product.images) return;
                const mainImg = productsGrid.querySelector(`.main-gallery-image[data-product-id='${productId}']`);
                if (mainImg) {
                    mainImg.src = product.images[imgIdx];
                }
                productsGrid.querySelectorAll(`.gallery-thumb[data-product-id='${productId}']`).forEach((thumb, idx) => {
                    thumb.style.border = (idx === imgIdx) ? '2px solid #8B4513' : '';
                });
            }
        });
        console.log('Products loaded successfully!');
    } catch (error) {
        console.error('Error loading products:', error);
        if (productsGrid) {
            productsGrid.innerHTML = '<div class="error-message"><p>Error loading products. Please refresh the page.</p></div>';
        }
    }
}

// Load featured products for home page
async function loadFeaturedProducts() {
    console.log('Loading featured products...');
    if (!productsGrid) {
        console.error('Products grid not found for featured products!');
        return;
    }
    try {
        productsGrid.innerHTML = '';
        // Fetch featured products from Supabase (assuming a 'featured' boolean column)
        const { data: featuredProducts, error } = await supabaseClient.from('products').select('*').eq('featured', true);
        if (error) throw error;
        if (!featuredProducts || featuredProducts.length === 0) {
            productsGrid.innerHTML = '<div class="no-products"><p>No featured products available.</p></div>';
            return;
        }
        featuredProducts.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card fade-in-up';
            productCard.setAttribute('data-product-id', product.id);
            let mainImage = product.image_url || (product.images && product.images.length ? product.images[0] : 'logo.jpeg');
            let galleryHtml = '';
            if (product.images && product.images.length > 1) {
                galleryHtml = `
                    <div class="product-gallery">
                        <img src="${mainImage}" alt="${product.name}" class="product-image main-gallery-image" data-product-id="${product.id}" onerror="this.src='logo.jpeg'">
                        <div class="gallery-thumbnails">
                            ${product.images.map((img, i) => `<img src="${img}" class="gallery-thumb" data-product-id="${product.id}" data-img-idx="${i}" style="max-width:40px;max-height:40px;cursor:pointer;margin:2px;border-radius:4px;${i===0?'border:2px solid #8B4513;':''}">`).join('')}
                        </div>
                    </div>
                `;
            } else {
                galleryHtml = `<img src="${mainImage}" alt="${product.name}" class="product-image" data-product-id="${product.id}" onerror="this.src='logo.jpeg'">`;
            }
            productCard.innerHTML = `
                ${galleryHtml}
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-actions">
                        <div class="product-price">${product.currency || 'TND'} ${Number(product.price).toFixed(2)}</div>
                        <button class="add-to-cart" onclick="addToCart('${product.id}')" ${product.inventory <= 0 ? 'disabled' : ''}>
                            ${product.inventory > 0 ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                    </div>
                </div>
            `;
            productCard.addEventListener('click', function(e) {
                if (
                  e.target.classList.contains('add-to-cart') ||
                  e.target.classList.contains('gallery-thumb')
                ) return;
                window.location.href = `product.html?id=${product.id}`;
            });
            productsGrid.appendChild(productCard);
        });
        productsGrid.addEventListener('click', function(e) {
            if (e.target.classList.contains('gallery-thumb')) {
                const productId = e.target.getAttribute('data-product-id');
                const imgIdx = parseInt(e.target.getAttribute('data-img-idx'));
                const product = featuredProducts.find(p => p.id == productId);
                if (!product || !product.images) return;
                const mainImg = productsGrid.querySelector(`.main-gallery-image[data-product-id='${productId}']`);
                if (mainImg) {
                    mainImg.src = product.images[imgIdx];
                }
                productsGrid.querySelectorAll(`.gallery-thumb[data-product-id='${productId}']`).forEach((thumb, idx) => {
                    thumb.style.border = (idx === imgIdx) ? '2px solid #8B4513' : '';
                });
            }
        });
        console.log('Featured products loaded successfully!');
    } catch (error) {
        console.error('Error loading featured products:', error);
        if (productsGrid) {
            productsGrid.innerHTML = '<div class="error-message"><p>Error loading featured products. Please refresh the page.</p></div>';
        }
    }
}

// Add to cart functionality
async function addToCart(productId) {
    console.log('Adding product to cart:', productId);
    console.log('Current cart:', cart);
    try {
        // Fetch product from Supabase
        const { data: product, error } = await supabaseClient.from('products').select('*').eq('id', productId).single();
        if (error || !product) {
            console.log('Product not found or out of stock:', productId);
            showNotification('Product not found or out of stock', 'error');
            return;
        }
        if (product.inventory <= 0) {
            showNotification('Product is out of stock', 'error');
            return;
        }
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        localStorage.setItem('uima_cart', JSON.stringify(cart));
        updateCartDisplay();
        showNotification('Product added to cart!');
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('Error adding product to cart', 'error');
    }
}

// Update cart display
async function updateCartDisplay() {
    // Save cart to localStorage
    localStorage.setItem('uima_cart', JSON.stringify(cart));
    if (!cartCount) return;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    // Update cart modal
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1rem;
                border-bottom: 1px solid #f0f0f0;
                margin-bottom: 1rem;
            `;
            cartItem.innerHTML = `
                <div>
                    <h4 style="margin: 0; color: #8B4513;">${item.name}</h4>
                    <p style="margin: 0.25rem 0; color: #8B7355;">${item.currency || 'TND'} ${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" style="background: #8B4513; color: white; border: none; border-radius: 50%; width: 25px; height: 25px; cursor: pointer;">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" style="background: #8B4513; color: white; border: none; border-radius: 50%; width: 25px; height: 25px; cursor: pointer;">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background: #f44336; color: white; border: none; border-radius: 50%; width: 25px; height: 25px; cursor: pointer; margin-left: 0.5rem;">×</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
        if (cartTotal) {
            cartTotal.textContent = `TND ${total.toFixed(2)}`;
        }
    }
}

// Update quantity in cart
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        // Always save cart after change
        localStorage.setItem('uima_cart', JSON.stringify(cart));
        updateCartDisplay();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    // Always save cart after change
    localStorage.setItem('uima_cart', JSON.stringify(cart));
    updateCartDisplay();
    showNotification('Product removed from cart');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'info' ? '#8B4513' : type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(139, 69, 19, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Contact form handling
function handleContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        console.log('Contact form submitted!'); // Debug log
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        const formData = new FormData(contactForm);
        const messageData = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            status: 'unread',
            created_at: new Date().toISOString()
        };
        try {
            const { error } = await supabaseClient.from('messages').insert([messageData]);
            if (error) throw error;
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            contactForm.reset();
            // Send EmailJS notification
            emailjs.send('service_hwhqcw8', 'YOUR_TEMPLATE_ID', {
              name: messageData.name,
              email: messageData.email,
              title: messageData.subject,
              message: messageData.message,
              time: new Date().toLocaleString()
            }).then(function(response) {
               console.log('Contact email sent!', response.status, response.text);
            }, function(error) {
               console.error('EmailJS error:', error);
            });
        } catch (error) {
            console.error('Error submitting contact form:', error);
            showNotification('Sorry, there was an error sending your message. Please try again or contact us directly.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    });
}

// Cart modal functionality
function initializeCartModal() {
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            // Only update the cart display, do NOT reload cart from localStorage here
            if (typeof updateCartDisplay === 'function') updateCartDisplay();
            if (cartModal) {
                cartModal.style.display = 'block';
            }
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (cartModal) {
                cartModal.style.display = 'none';
            }
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
}

// Initialize page based on current URL
async function initializePage() {
    console.log('Initializing page...');
    try {
        const currentPage = window.location.pathname;
        console.log('Current page:', currentPage);
        if (currentPage.includes('products.html')) {
            console.log('Loading products page...');
            const category = getUrlParameter('category') || 'all';
            await loadProducts(category);
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterProducts(btn.dataset.category);
                });
            });
        }
        if (currentPage.includes('index.html') || currentPage === '/') {
            console.log('Loading home page...');
            await loadFeaturedProducts();
        }
        await updateCartDisplay();
        console.log('Page initialization complete!');
    } catch (error) {
        console.error('Error initializing page:', error);
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Starting initialization...');
    // Initialize language system first
    initializeLanguageSystem();
    // Initialize DOM elements
    initializeElements();
    // Initialize navigation
    initializeNavigation();
    // Initialize cart modal
    initializeCartModal();
    // Initialize contact form if on contact page (fix: match both /contact and /contact.html)
    if (window.location.pathname.includes('contact')) {
        console.log('Attaching contact form handler...');
        handleContactForm();
    }
    // Initialize checkout modal
    initializeCheckoutModal();
    // Initialize page
    initializePage();
    // Enhance cart modal checkout button
    enhanceCartCheckoutButton();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .fade-in-up {
        animation: slideIn 0.6s ease-out;
    }
    
    .no-products {
        text-align: center;
        padding: 2rem;
        color: #8B7355;
    }
    
    .error-message {
        text-align: center;
        padding: 2rem;
        color: #f44336;
    }
`;
document.head.appendChild(style);

// Handle category card clicks on home page
document.addEventListener('DOMContentLoaded', () => {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const categories = ['woodcraft', 'natural', 'traditional'];
            const category = categories[index];
            window.location.href = `products.html?category=${category}`;
        });
    });
});

// Add this at the top of the file, after variable declarations
if (window.location.protocol === 'file:') {
    document.addEventListener('DOMContentLoaded', function() {
        const grid = document.getElementById('products-grid');
        if (grid) {
            grid.innerHTML = '<div class="error-message"><p><b>Products cannot be loaded when opening this file directly.<br>Please use a local server (http://localhost:8000) instead of file://</b></p></div>';
        }
    });
}

// Add checkout modal logic
function initializeCheckoutModal() {
  // Create modal if not present
  if (!document.getElementById('checkout-modal')) {
    const modal = document.createElement('div');
    modal.id = 'checkout-modal';
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <span class="close" id="close-checkout">&times;</span>
        <h2 data-translate="checkout.title">Checkout</h2>
        <form id="checkout-form" style="display:flex;flex-direction:column;gap:1em;">
          <input type="text" id="checkout-name" data-translate-placeholder="form.name" placeholder="Name" required>
          <input type="text" id="checkout-address" data-translate-placeholder="form.address" placeholder="Address" required>
          <input type="tel" id="checkout-phone" data-translate-placeholder="form.phone" placeholder="Phone number" required>
          <div class="form-group">
            <label data-translate="checkout.payment.label" style="margin-bottom:0.5em;font-weight:500;">Payment Method</label>
            <div style="display:flex;gap:1em;align-items:center;">
              <label style="display:flex;align-items:center;gap:0.3em;">
                <input type="radio" name="payment-method" value="E-DINAR" required>
                <span data-translate="checkout.payment.edinar">E-DINAR</span>
              </label>
              <label style="display:flex;align-items:center;gap:0.3em;">
                <input type="radio" name="payment-method" value="Delivery" required>
                <span data-translate="checkout.payment.delivery">Payment on Delivery</span>
              </label>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" data-translate="checkout.placeOrder">Place Order</button>
        </form>
        <div id="checkout-confirm" style="display:none;margin-top:1em;color:#27ae60;font-weight:600;text-align:center;"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  checkoutModal = document.getElementById('checkout-modal');
  checkoutForm = document.getElementById('checkout-form');
  checkoutName = document.getElementById('checkout-name');
  checkoutAddress = document.getElementById('checkout-address');
  checkoutPhone = document.getElementById('checkout-phone');
  checkoutConfirm = document.getElementById('checkout-confirm');

  // Close logic
  document.getElementById('close-checkout').onclick = () => { checkoutModal.style.display = 'none'; };
  window.addEventListener('click', (e) => { if (e.target === checkoutModal) checkoutModal.style.display = 'none'; });

  // Autofill if logged in
  function autofillCheckout() {
    const user = JSON.parse(sessionStorage.getItem('uima_user') || 'null');
    if (user) {
      checkoutName.value = user.name || '';
      checkoutAddress.value = user.address || '';
      checkoutPhone.value = user.phone || '';
    } else {
      checkoutName.value = '';
      checkoutAddress.value = '';
      checkoutPhone.value = '';
    }
  }

  // Show checkout modal
  window.showCheckoutModal = function() {
    const user = JSON.parse(sessionStorage.getItem('uima_user') || 'null');
    if (!user) {
      const back = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `login.html?back=${back}`;
      return;
    }
    autofillCheckout();
    checkoutConfirm.style.display = 'none';
    checkoutForm.style.display = '';
    checkoutModal.style.display = 'block';
  };

  // Submit order
  checkoutForm.onsubmit = async function(e) {
    e.preventDefault();
    if (!cart.length) return;
    const name = checkoutName.value.trim();
    const address = checkoutAddress.value.trim();
    const phone = checkoutPhone.value.trim();
    const paymentMethod = checkoutForm.querySelector('input[name="payment-method"]:checked')?.value;
    if (!name || !address || !phone || !paymentMethod) return;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const items = cart.map(item => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity, currency: item.currency || 'TND' }));
    const user = JSON.parse(sessionStorage.getItem('uima_user') || 'null');
    if (!user) {
      const back = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `login.html?back=${back}`;
      return;
    }
    const order = {
      user_id: user.id || null,
      customer_name: name,
      customer_address: address,
      customer_phone: phone,
      customer_email: (user?.email || ''),
      items,
      total,
      currency: items[0]?.currency || 'TND',
      payment_method: paymentMethod,
      status: 'Pending',
      created_at: new Date().toISOString()
    };
    console.log('Placing order:', order, 'Current user:', user);
    // Save order to Supabase
    const { error } = await supabaseClient.from('orders').insert([order]);
    if (error) {
      alert('Error placing order: ' + error.message);
      return;
    }
    cart = [];
    updateCartDisplay();
    checkoutForm.style.display = 'none';
    checkoutConfirm.textContent = 'Thank you! Your order has been placed.';
    checkoutConfirm.style.display = 'block';
    setTimeout(() => { checkoutModal.style.display = 'none'; }, 1800);
  };
}

// Enhance cart modal checkout button
function enhanceCartCheckoutButton() {
  const cartModal = document.getElementById('cart-modal');
  if (!cartModal) return;
  const btn = cartModal.querySelector('.btn.btn-primary');
  if (btn) {
    btn.onclick = (e) => { 
      e.preventDefault(); 
      if (typeof window.showCheckoutModal === 'function') {
        window.showCheckoutModal(); 
      } else {
        console.error('showCheckoutModal function not available');
        alert('Checkout functionality not available. Please try refreshing the page.');
      }
    };
  }
} 

const SUPABASE_URL = 'https://idchrojnxsfddvbpmrbd.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlkY2hyb2pueHNmZGR2YnBtcmJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEzNDQ0OTMsImV4cCI6MjA2NjkyMDQ5M30.lFPPPWlMqoF2uTlwZnHnGFNsbw2kZRKYEY4vryK3Q5o';
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Fetch products from Supabase
async function loadProductsFromSupabase() {
  const { data, error } = await supabaseClient
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    console.error('Error loading products:', error.message);
    return [];
  }
  return data;
}

// Render products from Supabase on products.html
if (window.location.pathname.endsWith('products.html')) {
  document.addEventListener('DOMContentLoaded', async () => {
    const spinner = document.getElementById('products-loading-spinner');
    if (spinner) spinner.style.display = 'block';
    const products = await loadProductsFromSupabase();
    const productsGrid = document.getElementById('products-grid');
    if (spinner) spinner.style.display = 'none';
    productsGrid.innerHTML = '';
    if (!products.length) {
      productsGrid.innerHTML = '<div class="no-products"><p>No products found.</p></div>';
      return;
    }
    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card fade-in-up';
      card.setAttribute('data-product-id', product.id);
      // Image
      const imgUrl = product.image_url || 'logo.jpeg';
      card.innerHTML = `
        <img src="${imgUrl}" alt="${product.name}" class="product-image" onerror="this.src='logo.jpeg'">
        <div class="product-info">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-price">TND ${Number(product.price).toFixed(2)}</div>
          <button class="add-to-cart" data-product-id="${product.id}" ${product.inventory <= 0 ? 'disabled' : ''}>Add to Cart</button>
        </div>
      `;
      // Product click (except add-to-cart)
      card.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) return;
        window.location.href = `product.html?id=${product.id}`;
      });
      productsGrid.appendChild(card);
    });
    // Add to cart button logic
    productsGrid.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const productId = btn.getAttribute('data-product-id');
        const product = products.find(p => String(p.id) === String(productId));
        if (product) addToCartSupabase(product);
      });
    });
  });
}

// Add to cart for Supabase products
function addToCartSupabase(product) {
  const existingItem = cart.find(item => String(item.id) === String(product.id));
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      currency: product.currency || 'TND',
      image_url: product.image_url || '',
    });
  }
  localStorage.setItem('uima_cart', JSON.stringify(cart));
  updateCartDisplay();
  showNotification('Product added to cart!');
}

// Add EmailJS initialization at the top (if not already present)
if (typeof emailjs === 'undefined') {
  var script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js';
  script.onload = function() {
    emailjs.init('YOUR_USER_ID'); // <-- Replace with your EmailJS user ID
  };
  document.head.appendChild(script);
} else {
  emailjs.init('YOUR_USER_ID'); // <-- Replace with your EmailJS user ID
}