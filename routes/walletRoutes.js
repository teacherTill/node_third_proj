import express from 'express'
import User from '../models/User.js'

const router = express.Router()

router.post('/set-balance', async (req, res) => {
  try {
    const { initialBalance } = req.body

    if (
      !initialBalance ||
      typeof initialBalance !== 'number' ||
      initialBalance < 0
    ) {
      return res.status(400).json({ message: 'Некорректный баланс' })
    }
    const user = new User({
      initialBalance,
      currentBalance: initialBalance,
      transactions: [],
    })
    await user.save()

    res.status(201).json({ message: 'Пользователь успешно создан' })
  } catch (error) {
    res.status(500).json({ message: 'Ошибка на сервере(' })
  }
})

router.patch('/add-balance/:userId', async (req, res) => {
  try {
    const { userId } = req.params
    const { amount } = req.body
    // id нужно проверять
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ message: 'Неверная сумма' })
    }

    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' })
    }
    user.currentBalance += amount
    const transaction = {
      type: 'income',
      amount,
      date: new Date(),
    }
    user.transactions.push(transaction)
    await user.save()

    res.status(200).json({
      message: `Success! currentBalance:${user.currentBalance}`,
      transaction,
    })
  } catch (error) {
    res.status(500).json({ message: 'server  error' })
  }
})
router.patch('/add-expense/:userId', async (req, res) => {
  try {
    const { userId } = req.params
    const { amount } = req.body
    // id нужно проверять
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ message: 'Неверная сумма' })
    }

    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({ message: 'Пользователь не найден' })
    }
    if (user.currentBalance < amount) {
      return res.status(400).json({ message: 'Недостаточно средств' })
    }
    user.currentBalance -= amount
    const transaction = {
      type: 'expense',
      amount,
      date: new Date(),
    }
    user.transactions.push(transaction)
    await user.save()

    res.status(200).json({
      message: `Success! currentBalance:${user.currentBalance}`,
      transaction,
    })
  } catch (error) {
    res.status(500).json({ message: 'server  error' })
  }
})

export default router
