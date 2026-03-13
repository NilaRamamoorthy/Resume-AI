import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def webpage_to_pdf(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST request required"}, status=400)

    try:
        data = json.loads(request.body)
        url = data.get("url")
    except:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    if not url:
        return JsonResponse({"error": "URL is required"}, status=400)

    return JsonResponse({
        "ok": True,
        "message": "PDF endpoint working",
        "url_received": url
    })


@csrf_exempt
def webpage_to_image(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST request required"}, status=400)

    try:
        data = json.loads(request.body)
        url = data.get("url")
    except:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    if not url:
        return JsonResponse({"error": "URL is required"}, status=400)

    return JsonResponse({
        "ok": True,
        "message": "Image endpoint working",
        "url_received": url
    })


@csrf_exempt
def website_screenshot(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST request required"}, status=400)

    try:
        data = json.loads(request.body)
        url = data.get("url")
    except:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    if not url:
        return JsonResponse({"error": "URL is required"}, status=400)

    return JsonResponse({
        "ok": True,
        "message": "Screenshot endpoint working",
        "url_received": url
    })
