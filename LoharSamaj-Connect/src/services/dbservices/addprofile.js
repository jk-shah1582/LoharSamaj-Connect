import { supabase } from "../superbase";

export async function addProfile(tableName, payload) {

  const { data, error } = await supabase
    .from(tableName)
    .insert(payload)
    .select();

  if (error) {
    //console.error("Error adding profile:", error);
    throw error;
  }
  return data;
}
