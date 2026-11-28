import java.io.File;import java.util.*;
public class Scan{public static void main(String[] a){List<String> l=new ArrayList<>();for(File f:new File("music").listFiles())l.add("\""+f.getName()+"\"");System.out.println("["+String.join(",",l)+"]");}}
