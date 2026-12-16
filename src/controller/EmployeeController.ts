import { getManager } from "typeorm";
import { Employee } from "../entities/Employee";
import type { Request, Response } from "express";
import type { Controller } from "./Controller";

export class EmployeeController implements Controller {
    async getAll(request: Request, response: Response) {
        const repository = getManager().getRepository(Employee);
        const employees = await repository.find();
        response.send(employees);
    }

    async getById(request: Request, response: Response) {
        const repository = getManager().getRepository(Employee);
        const employee = await repository.findOne({ where: { id: Number(request.params.id) } });

        if (!employee) {
            response.status(404);
            response.end();
            return;
        }

        response.send(employee);
    }

    async post(request: Request, response: Response) {
        const repository = getManager().getRepository(Employee);
        const newPost = repository.create(request.body);

        await repository.save(newPost);
        response.send(newPost);
    }

    async putById(request: Request, response: Response) {
        const repository = getManager().getRepository(Employee);
        const employee = await repository.findOne({ where: { id: Number(request.params.id) } });
        repository.merge(employee, request.body);
        const result = await repository.save(employee);
        response.send(result);
    }

    async deleteById(request: Request, response: Response) {
        const repository = getManager().getRepository(Employee);
        const deleteItem = await repository.delete({ id: Number(request.params.id) });
        response.send(deleteItem);
    }
}
