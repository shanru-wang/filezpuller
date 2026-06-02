addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const bucket = filez
  const objectKey = "somestuff.zip"

  const object = await bucket.get(objectKey)

  if (!object) {
    return new Response("File not found", { status: 404 })
  }

  return new Response(object.body, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${objectKey}"`,
    }
  })
}
