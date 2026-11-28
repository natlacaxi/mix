import 'dart:convert';import 'dart:io';
void main()=>print(jsonEncode(Directory('music').listSync().map((e)=>e.uri.pathSegments.last).toList()..sort()));
