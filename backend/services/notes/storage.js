// File storage abstraction — currently a stub. Wire this up to Supabase
// Storage, S3, or local disk depending on your deployment target.

export async function uploadFile(file) {
  // Example with Supabase Storage:
  //
  // import { createClient } from "@supabase/supabase-js";
  // const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  // const path = `${Date.now()}-${file.originalname}`;
  // const { data, error } = await supabase.storage
  //   .from(process.env.SUPABASE_STORAGE_BUCKET)
  //   .upload(path, file.buffer, { contentType: file.mimetype });
  // if (error) throw error;
  // return supabase.storage.from(process.env.SUPABASE_STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;

  throw new Error("File storage not yet configured — see services/notes/storage.js");
}
