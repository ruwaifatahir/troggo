import { getNewsByCurrency } from "../lib/panic"
import { filterByTimeISO } from "../lib/utils";

const PANIC_POST_LOOK_BACK_S = 3600;


export const main = async () => {
    const posts = filterByTimeISO(await getNewsByCurrency("ethereum"),     PANIC_POST_LOOK_BACK_S);
}