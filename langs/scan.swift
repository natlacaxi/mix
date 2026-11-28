import Foundation
let l = (try? FileManager.default.contentsOfDirectory(atPath: "music")) ?? []
print(String(data: try! JSONEncoder().encode(l.sorted()), encoding: .utf8)!)
