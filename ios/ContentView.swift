// App iOS (Xcode) : ajouter le dossier web du projet (index.html, icônes) aux ressources.
import SwiftUI
import WebKit

struct Web: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let c = WKWebViewConfiguration()
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        let w = WKWebView(frame: .zero, configuration: c)
        if let u = Bundle.main.url(forResource: "index", withExtension: "html") {
            w.loadFileURL(u, allowingReadAccessTo: u.deletingLastPathComponent())
        }
        return w
    }
    func updateUIView(_ v: WKWebView, context: Context) {}
}

@main struct TalcoMusimixApp: App {
    var body: some Scene { WindowGroup { Web().ignoresSafeArea() } }
}
