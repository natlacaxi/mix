IO.puts(Jason.encode!(File.ls!("music") |> Enum.sort()))  # nécessite la lib Jason
