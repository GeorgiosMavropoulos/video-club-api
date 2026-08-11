import fs from 'fs';
import path from 'path';

async function main() {

    // Load .env.local manually
    const envPath = path.join(process.cwd(), '.env.local');
    const envFile = fs.readFileSync(envPath, 'utf-8');

    for (const line of envFile.split(/\r?\n/)) {
        const [key, ...valueParts] = line.split('=');

        if (key && valueParts.length > 0) {
            process.env[key.trim()] = valueParts.join('=').trim();
        }
    }

    // Import database AFTER loading .env.local
    const { default: db } = await import('@/lib/db');

const movies: [
  number,
  string,
  string,
  string,
  string,
  string,
  string
][] = [
  [8, "The Mask", "Chuck Russell", "1994", "A timid bank clerk discovers a magical mask that transforms him into a manic superhero.", "Comedy", "/Images/mask.jpeg"],
  [8, "Superbad", "Greg Mottola", "2007", "Two high school friends try to make the most of their last days before graduation.", "Comedy", "/Images/superbad.jpeg"],
  [8, "Groundhog Day", "Harold Ramis", "1993", "A weatherman relives the same day over and over again until he learns to change.", "Comedy", "/Images/groundhog.jpeg"],

  [5, "The Shawshank Redemption", "Frank Darabont", "1994", "Two imprisoned men bond over years and find hope in a hopeless place.", "Drama", "/Images/shawshank.jpeg"],
  [5, "Forrest Gump", "Robert Zemeckis", "1994", "The story of a man with a low IQ who lives an extraordinary life.", "Drama", "/Images/forrest.jpeg"],
  [5, "The Godfather", "Francis Ford Coppola", "1972", "The aging patriarch of a crime dynasty transfers control to his reluctant son.", "Drama", "/Images/god.jpeg"],
  [5, "The Pursuit of Happyness", "Gabriele Muccino", "2006", "A struggling salesman takes custody of his son as he tries to build a better life.", "Drama", "/Images/pursuit.jpeg"],

  [8, "Die Hard", "John McTiernan", "1988", "A NYPD officer battles terrorists who have taken hostages in a Los Angeles skyscraper.", "Action", "/Images/die_hard.jpeg"],
  [8, "Mad Max: Fury Road", "George Miller", "2015", "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler.", "Action", "/Images/madmax.jpeg"],
  [8, "Gladiator", "Ridley Scott", "2000", "A betrayed Roman general seeks revenge against the corrupt emperor.", "Action", "/Images/gladiator.jpeg"],
  [8, "John Wick", "Chad Stahelski", "2014", "A retired hitman seeks vengeance for the killing of his dog.", "Action", "/Images/wick.jpeg"],

  [3, "The Conjuring", "James Wan", "2013", "Paranormal investigators work to help a family terrorized by a dark presence.", "Horror", "/Images/conj.jpeg"],
  [3, "It", "Andy Muschietti", "2017", "Children in a small town face a shape-shifting clown who preys on their fears.", "Horror", "/Images/it.jpeg"],
  [3, "A Nightmare on Elm Street", "Wes Craven", "1984", "A killer haunts teenagers in their dreams, causing real-life deaths.", "Horror", "/Images/nightmare.jpeg"],

  [6, "Se7en", "David Fincher", "1995", "Two detectives hunt a serial killer who uses the seven deadly sins as his motives.", "Crime Thriller", "/Images/7.jpeg"],
  [6, "The Departed", "Martin Scorsese", "2006", "An undercover cop and a mole in the police try to identify each other.", "Crime Thriller", "/Images/dep.jpeg"],
  [6, "Gone Girl", "David Fincher", "2014", "A man becomes the prime suspect in the disappearance of his wife.", "Crime Thriller", "/Images/gone.jpeg"],

  [7, "March of the Penguins", "Luc Jacquet", "2005", "A documentary following the annual journey of Emperor penguins in Antarctica.", "Documentary", "/Images/penguins.jpeg"],
  [7, "13th", "Ava DuVernay", "2016", "Examines the history of racial inequality in the United States prison system.", "Documentary", "/Images/13.jpeg"],
  [7, "Planet Earth II", "David Attenborough", "2016", "Explores the beauty and diversity of life on Earth.", "Documentary", "/Images/p2.jpeg"]
];

if (!db) {
  throw new Error("Database is not initialized");
}

const insertMovie = db.prepare(`
  INSERT INTO movies
  (category_id, title, director, date, plot, genre, image)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

const seedMovies = db.transaction(() => {
  for (const movie of movies) {
    insertMovie.run(...movie);
  }
});

seedMovies();

console.log(`${movies.length} movies inserted successfully!`);

}

export default main();