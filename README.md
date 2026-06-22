
npm install

configurer la base de donne:
creer un base de donne PlaniSalle ou configure : prisma/prisma.service.ts

npx prisma migrate dev

npx prisma generate
npx prisma db seed

npm run stard:dev
tester avec postman : 

POST : http://localhost:3001/auth/login
Body JSON 
{
  "email": "admin@planisalle.com",
  "password": "Admin123@"
}

