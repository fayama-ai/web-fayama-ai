const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = "C:\\Users\\USER\\Documents\\Mes_Travaux";
const sections = {
  economie: path.join(rootDir, "Economie_Econometrie"),
  ml: path.join(rootDir, "Machine_Learning"),
  finance: path.join(rootDir, "Projet_Finance-Actuariat")
};

// 1. Create Directories
console.log("Creating directory structure...");
if (!fs.existsSync(rootDir)) {
  fs.mkdirSync(rootDir, { recursive: true });
}
Object.values(sections).forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// 2. Move existing local projects-finance-actuariat repository
const localSrc = "C:\\Users\\USER\\Documents\\ENSAE\\ISE3\\projets-finance-actuariat";
const localDest = path.join(sections.finance, "projets-finance-actuariat");

if (fs.existsSync(localSrc) && !fs.existsSync(localDest)) {
  console.log(`Moving local repository from ${localSrc} to ${localDest}...`);
  try {
    fs.renameSync(localSrc, localDest);
    console.log("Moved successfully!");
  } catch (err) {
    console.log("fs.rename failed (possibly cross-drive). Copying files...");
    // Fallback to moving via command line or copy-paste
    try {
      execSync(`xcopy "${localSrc}" "${localDest}" /E /I /H /Y`);
      console.log("Copied successfully! Deleting source...");
      fs.rmSync(localSrc, { recursive: true, force: true });
    } catch (e) {
      console.error("Failed to copy/move local repository:", e);
    }
  }
} else {
  console.log("Local repository already moved or doesn't exist at source.");
}

// 3. Define repository lists to clone
const repoList = [
  // Root Level (Untouched / Stats)
  { name: "ANALYSE_PAUVRETE_2025", targetDir: rootDir },
  { name: "Projet_pauvrete", targetDir: rootDir },
  { name: "Projzt_sondage", targetDir: rootDir },
  { name: "2024_Cours_Projet_Statistique_Sous_R_ENSAE-", targetDir: rootDir },
  
  // Section 1: Economie & Econometrie
  { name: "Economie-et-Econometrie", targetDir: sections.economie },
  { name: "burkina_donnees_geographiques", targetDir: sections.economie },
  { name: "burkina_cartes_thematiques", targetDir: sections.economie },
  { name: "burkina_application_shiny", targetDir: sections.economie },
  
  // Section 2: Machine Learning
  { name: "Machine-Learning", targetDir: sections.ml },
  { name: "machine_learning2_Documents", targetDir: sections.ml },
  { name: "TP-machine_learning_Classification", targetDir: sections.ml },
  { name: "application-de-churn-fortuneo", targetDir: sections.ml },
  { name: "API_fortuneo", targetDir: sections.ml },
  
  // Section 3: Finance & Actuariat
  { name: "base_donnes", targetDir: sections.finance },
  { name: "APPLICO2", targetDir: sections.finance },
  { name: "PROJET_PRESENTATION", targetDir: sections.finance },
  { name: "PROJET2", targetDir: sections.finance },
  { name: "projet_R", targetDir: sections.finance },
  { name: "Awoutokoffisamson", targetDir: sections.finance }
];

// 4. Clone repositories
repoList.forEach(repo => {
  const finalDest = path.join(repo.targetDir, repo.name);
  if (fs.existsSync(finalDest)) {
    console.log(`Repository ${repo.name} already exists in target folder, skipping.`);
    return;
  }
  
  const url = `https://github.com/Awoutokoffisamson/${repo.name}.git`;
  console.log(`Cloning ${repo.name} into ${repo.targetDir}...`);
  try {
    execSync(`git clone ${url}`, { cwd: repo.targetDir, stdio: 'inherit' });
    console.log(`Successfully cloned ${repo.name}!`);
  } catch (err) {
    console.error(`Failed to clone ${repo.name}:`, err.message);
  }
});

console.log("\nSetup complete! All projects organized in C:\\Users\\USER\\Documents\\Mes_Travaux\\");
