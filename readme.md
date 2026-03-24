Dependencia para rodar vários Scripts ao mesmo tempo abrindo as portas do servidores

npm install concurrently


predefinição de rodar todos os scripts necessários, já salvo no package.json

  "scripts": {
    "upload": "node serverUpload.js",
    "patrimonio": "node serverPatrimonio.js",
    "camisetas": "node serverCamisetas.js",
    "todos": "concurrently \"npm run upload\" \"npm run patrimonio\" \"npm run camisetas\" \"npx json-server db.json\""
  }