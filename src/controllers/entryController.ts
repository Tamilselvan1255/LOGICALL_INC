import express from "express";
import Entry from "../models/entriesModel";
import { Op } from "sequelize";
import entrySchema from "../helpers/validator";

const createEntry = async (req: express.Request, res: express.Response) => {
  try {
    const { error, value } = entrySchema.validate(req.body);
    if (error) {
      return res.status(400).send({ error: error.details[0].message });
    }
    const { title, type } = value;
    const existEntry = await Entry.findOne({ where: { title, type } });
    if (existEntry) {
      return res.status(400).send({ error: "Entry already exists!" });
    }

    await Entry.create(req.body);
    return res.status(200).send({ message: "Entry created successfully!" });
  } catch (error) {
    console.error("Error while creating entry", error);
    return res.status(500).send({ error: "Internal server error" });
  }
};

const viewAllEntries = async (req: express.Request, res: express.Response) => {
  const limit = Number(req.query.limit || 10);
  const page = Number(req.query.page || 1);
  const search = req.query.search ? String(req.query.search) : "";
  try {
    const offset = (page - 1) * limit;

    const searchCondition: any = {
      isDeleted: false,
      ...(search && {
        title: {
          [Op.like]: `%${search}%`,
        },
      }),
    };

    const { count, rows } = await Entry.findAndCountAll({
      where: searchCondition,
      limit,
      offset,
      order: [["createdAt", "desc"]],
    });
    if (rows.length === 0) {
      return res.status(404).send({ error: "No entries found" });
    }

    const result = {
      data: rows,
      page,
      countPerPage: rows.length,
      totalCount: count,
    };
    return res.status(200).send(result);
  } catch (error) {
    console.error("Error while fetching entries", error);
    return res.status(500).send({ error: "Internal server error" });
  }
};

const updateEntry = async (req: express.Request, res: express.Response) => {
  const entryId = req.params.id;
  try {
    const existEntry = await Entry.findOne({
      where: { id: entryId, isDeleted: false },
    });
    if (!existEntry) {
      return res.status(404).send({ error: "Entry not exists!" });
    }

    const { error, value } = entrySchema.validate(req.body);
    if (error) {
      return res.status(400).send({ error: error.details[0].message });
    }
    const { type, title } = value;

    const existTitle = await Entry.findOne({
      where: { title, type, id: { [Op.ne]: entryId } },
    });
    if (existTitle) {
      return res.status(400).send({ error: "Title and Type already exists!" });
    }

    await existEntry.update(req.body);

    return res.status(200).send({ message: "Entry updated successfully!" });
  } catch (error) {
    console.error("Error while updating entry", error);
    return res.status(500).send({ error: "Internal server error" });
  }
};

const deleteEntry = async (req: express.Request, res: express.Response) => {
  const entryId = req.params.id;
  try {
    const existEntry = await Entry.findOne({
      where: { id: entryId, isDeleted: false },
    });
    if (!existEntry) {
      return res.status(404).send({ error: "Entry not exists!" });
    }

    await existEntry.update({ isDeleted: true });
    return res.status(200).send({ message: "Entry removed successfully!" });
  } catch (error) {
    console.error("Error while deleting entry", error);
    return res.status(500).send({ error: "Internal server error" });
  }
};

export default { createEntry, viewAllEntries, updateEntry, deleteEntry };
