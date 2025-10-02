import express from 'express';
import { sequelize } from './db';
import productRoutes from './routes/product.routs';

const app = express();
app.use(express.json());

app.use('/products', productRoutes);

app.listen(3000, async () => {
  console.log('Server started on port 3000');
  await sequelize.sync();
});
