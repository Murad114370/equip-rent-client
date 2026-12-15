export async function uploadToImgbb(file: File): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey) {
    throw new Error("ImgBB API key is missing. Set NEXT_PUBLIC_IMGBB_API_KEY.");
  }
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select a valid image file.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must be under 5MB.");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData,
  });
  const json = await response.json();
  const url = json?.data?.display_url || json?.data?.url;

  if (!response.ok || !json?.success || !url) {
    throw new Error(json?.error?.message || "Failed to upload image to ImgBB.");
  }
  return url as string;
}