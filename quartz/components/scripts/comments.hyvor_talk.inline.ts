const script = `
  function loadHyvorTalk() {
    const container = document.getElementById("hyvor-talk-container")
    if (!container) {
      return
    }

    const websiteId = container.dataset.websiteId
    if (!websiteId) {
      return
    }

    const pageId = window.location.pathname
    const pageUrl = window.location.href

    // Remove existing widget if present
    const existingWidget = document.getElementById("hyvor-talk-widget")
    if (existingWidget) {
      existingWidget.remove()
    }

    // Create new widget container
    const newWidget = document.createElement("div")
    newWidget.id = "hyvor-talk-widget"
    container.appendChild(newWidget)

    // Load the script if not already loaded
    if (!window.HyvorTalk) {
      const hyvorScript = document.createElement("script")
      hyvorScript.src = "https://talk.hyvor.com/web/embed.js"
      hyvorScript.async = true
      hyvorScript.onload = () => {
        if (window.HyvorTalk) {
          window.HyvorTalk.load({
            websiteId: websiteId,
            pageId: pageId,
            pageUrl: pageUrl,
            containerId: "hyvor-talk-widget",
          })
        }
      }
      document.head.appendChild(hyvorScript)
    } else {
      // If script is already loaded, just reload the widget
      window.HyvorTalk.load({
        websiteId: websiteId,
        pageId: pageId,
        pageUrl: pageUrl,
        containerId: "hyvor-talk-widget",
      })
    }
  }

  // Initial load
  loadHyvorTalk()

  // Listen for Quartz SPA navigation event
  document.addEventListener("nav", () => {
    loadHyvorTalk()
  })
`

export default script
