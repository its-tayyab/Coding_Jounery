"use server";
import fs from "fs/promises";

export const submitAction = async (prevState, e) => {
    const data = Array.from({ length: 30_000_000 }, (_, i) => ({
      index: i,
      magical: i === 29_000_000,
    }));

    const m = await data.find((item) => item.magical);

      await fs.writeFile(
        "data.txt",
        `Name is ${e.get("name")} and address is ${e.get("add")} magical number is ${m?.index}`,
      );

  return { message: "Data successfully saved!" };
};
