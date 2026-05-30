import { db } from "@workspace/db";
import { menuItemsTable, galleryImagesTable, testimonialsTable, businessInfoTable, openingHoursTable } from "@workspace/db";
import { eq } from "drizzle-orm";

export async function seedInitialData() {
  const existingMenu = await db.select().from(menuItemsTable).limit(1);
  if (existingMenu.length > 0) return;

  await db.insert(menuItemsTable).values([
    { category: "brokastis", name: "Pilngraudu maizes tosti ar avokādo smēriņu, plaučolu, lasi vai bekonu", description: "", price: "10.00", active: true },
    { category: "brokastis", name: "Angļu brokastis", description: "olas, bekons, tomāti, sēnes, maize", price: "8.50", active: true },
    { category: "brokastis", name: "Čorizo desiņas ar kartupeļu biezeni", description: "ar salātiem un mērci", price: "8.50", active: true },
    { category: "brokastis", name: "Zemnieku brokastis", description: "olas, kartupeļi, kūpināta gaļa", price: "9.00", active: true },
    { category: "brokastis", name: "Avokādo tostes ar briedinātiem tomātiem", description: "", price: "7.50", active: true },
    { category: "brokastis", name: "Sīrņiki ar ogām un krējumu", description: "", price: "6.50", active: true },
    { category: "otrie", name: "Dienas zupa ar maizi", description: "", price: "5.00", active: true },
    { category: "otrie", name: "Gnocchi ar kūpinātu lasi", description: "krēmsmarce, rukola", price: "11.00", active: true },
    { category: "otrie", name: "Cepta vista ar dārzeņiem", description: "ar kartupeļiem", price: "12.50", active: true },
    { category: "otrie", name: "Pasta carbonara", description: "ar bekonu un parmezānu", price: "10.50", active: true },
    { category: "otrie", name: "Grilēti dārzeņi ar hummusu", description: "un lavašu", price: "9.00", active: true },
    { category: "otrie", name: "Bento kastīte", description: "gaļa, dārzeņi, rīsi", price: "9.50", active: true },
    { category: "deserti", name: "Pašceptās kūkas (dienas piedāvājums)", description: "", price: "4.50", active: true },
    { category: "deserti", name: "Melleņu tarte", description: "", price: "4.00", active: true },
    { category: "deserti", name: "Karamelizētu riekstu tarte", description: "", price: "4.00", active: true },
    { category: "deserti", name: "Sīrņiki ar ogām", description: "desertu porcija", price: "5.00", active: true },
    { category: "deserti", name: "Medus kūka", description: "", price: "4.50", active: true },
    { category: "deserti", name: "Olu kūka ar putukrējumu", description: "", price: "3.50", active: true },
    { category: "dzērieni", name: "Espresso", description: "", price: "2.50", active: true },
    { category: "dzērieni", name: "Americano", description: "", price: "2.80", active: true },
    { category: "dzērieni", name: "Kapučīno / Latte", description: "", price: "3.50", active: true },
    { category: "dzērieni", name: "Flat White", description: "", price: "3.80", active: true },
    { category: "dzērieni", name: "Tēja", description: "", price: "2.50", active: true },
    { category: "dzērieni", name: "Svaigi spiestas sulas", description: "", price: "4.00", active: true },
    { category: "dzērieni", name: "Smūtijs", description: "", price: "5.00", active: true },
    { category: "dzērieni", name: "Limonāde", description: "", price: "3.50", active: true },
  ]);

  await db.insert(testimonialsTable).values([
    { authorName: "Inga K.", text: "Viss bija ļoti garšīgi un skaisti! Paldies!", rating: 5 },
    { authorName: "Mārtiņš L.", text: "Mājīga atmosfēra un lieliska apkalpošana. Noteikti atgriezīsimies!", rating: 5 },
    { authorName: "Anita B.", text: "Labākā kafejnīca Jelgavā! Pašceptās kūkas ir fantastiskas!", rating: 5 },
    { authorName: "Jānis P.", text: "Brokastis visas dienas garumā — tas ir sapnis! Ļoti iesaku.", rating: 5 },
  ]);

  await db.insert(businessInfoTable).values([
    { key: "name", value: "Clementine" },
    { key: "address", value: "Akadēmijas iela 4a, Jelgava, LV-3001" },
    { key: "phone", value: "+371 29 587 936" },
    { key: "email", value: "info@clementine.lv" },
    { key: "instagram", value: "#" },
    { key: "facebook", value: "#" },
    { key: "about_story", value: "Kafejnīca \"Clementine\" ir ģimenes bizness, kuru 2025. gada martā atvēra Karīna un Dmitrijs Kirilovi. Karīna par šo vietu sapņoja jau desmit gadus — viņa bieži gāja garām un nodomāja: kādreiz man šeit būs kafejnīca. Kad iepriekšējie saimnieki atbrīvoja telpas, abiem ar vīru tapa skaidrs — tagad ir īstais brīdis rīkoties. Viss izremontēts pašu spēkiem." },
    { key: "about_quote", value: "Es dzīvoju netālu, bieži gāju garām šai vietai un vienmēr pie sevis nodomāju – kādreiz man šeit būs kafejnīca." },
    { key: "about_quote_author", value: "Karīna" },
    { key: "reg_nr", value: "40203560761" },
  ]);

  await db.insert(openingHoursTable).values([
    { dayLv: "Pirmdiena", hours: "Pēc pieprasījuma" },
    { dayLv: "Otrdiena–Ceturtdiena", hours: "8:00–19:00" },
    { dayLv: "Piektdiena", hours: "8:00–21:00" },
    { dayLv: "Sestdiena", hours: "9:00–21:00" },
    { dayLv: "Svētdiena", hours: "9:00–18:00" },
  ]);
}
