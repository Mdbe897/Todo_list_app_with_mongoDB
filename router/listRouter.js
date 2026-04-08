const express = require("express")


const router = express.Router()
const {getList, createList, updateList, deleteList} = require('../controller/ListController')



router.get('/list', getList)
router.post('/list', createList)
router.put('/list/:id', updateList)
router.delete('/list/:id', deleteList)



module.exports = router