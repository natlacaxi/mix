using System.IO;using System.Linq;using System.Text.Json;
System.Console.WriteLine(JsonSerializer.Serialize(Directory.GetFiles("music").Select(Path.GetFileName)));
