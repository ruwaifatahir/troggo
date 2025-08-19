import Exa from "exa-js";
import { EXA_API_KEY } from "../environment";

const exa = new Exa(EXA_API_KEY);

export const exaCrawl = async (url: string) => {
  const result = await exa.getContents([url], {
    text: true,
    livecrawl: "always",
  });
  return result;
};

  