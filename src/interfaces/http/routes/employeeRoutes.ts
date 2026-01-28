import express from 'express';
import employeeController from '@/interfaces/http/controllers/EmployeeController';
import { createEmployeeSchema, updateEmployeeSchema } from '@/interfaces/http/middlewares/employeeValidation';
import { auth, restrictTo } from '@/interfaces/http/middlewares/auth';
import { validateRequest } from '@/shared/middlewares/validateRequest';

const router = express.Router();

// All routes require authentication
router.use(auth as any);

/**
 * @swagger
 * components:
 *   schemas:
 *     Employee:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - phone
 *         - position
 *         - department
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the employee
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         position:
 *           type: string
 *         department:
 *           type: string
 *         status:
 *           type: string
 *           enum: [active, inactive]
 */

/**
 * @swagger
 * /employees:
 *   get:
 *     summary: Returns the list of all employees
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: The list of employees
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Employee'
 *     responses:
 *       201:
 *         description: The employee was successfully created
 */
router.get('/', employeeController.getAll);
router.post('/', validateRequest(createEmployeeSchema), employeeController.create);

/**
 * @swagger
 * /employees/{id}:
 *   get:
 *     summary: Get employee by id
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: The employee description by id
 *       404:
 *         description: Employee not found
 *   patch:
 *     summary: Update employee by id
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Employee'
 *     responses:
 *       200:
 *         description: The employee was updated
 *   delete:
 *     summary: Delete employee by id
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: The employee was deleted
 */
import { upload } from '@/interfaces/http/middlewares/upload';

/**
 * @swagger
 * /employees/{id}/documents:
 *   post:
 *     summary: Upload a document for an employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Document uploaded successfully
 */
router.post('/:id/documents', upload.single('image'), employeeController.uploadDocument);

router.get('/:id', employeeController.getOne);

// Only admins can update, or delete
router.use(restrictTo('ADMIN'));

router.patch('/:id', validateRequest(updateEmployeeSchema), employeeController.update);
router.delete('/:id', employeeController.delete);

export default router;
