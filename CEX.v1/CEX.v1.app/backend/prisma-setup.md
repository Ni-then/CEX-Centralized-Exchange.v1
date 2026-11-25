npx prisma orm init
npx prisma contract emit (run this command inside the src/prisma not in the root dir)

npx prisma migration plan --name CEX-SCHEMA_init
npx prisma db migrate