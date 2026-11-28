package main
import ("encoding/json";"fmt";"os")
func main(){e,_:=os.ReadDir("music");l:=[]string{};for _,f:=range e{l=append(l,f.Name())};b,_:=json.Marshal(l);fmt.Println(string(b))}
