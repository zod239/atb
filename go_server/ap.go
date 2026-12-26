package main

import (
    "flag"

    "os"
    "log"
    "net/http"
    "github.com/gorilla/websocket"
    "errors"
     "bufio"
    "fmt"
    "net"
    	"time"

    // "strings"
    // "strconv"
)

var addr = flag.String("addr", "127.0.0.1:"+os.Args[1:][0], "http service address")
var addr2 = flag.String("addr2", "127.0.0.1:8081", "http service address")

var upgrader = websocket.Upgrader{
    CheckOrigin: func(r *http.Request) bool {
        origin := r.Header.Get("Origin")
        //log.Fatal("Z")
        return origin == "http://127.0.0.1:8000" || origin == "http://localhost:5173" || len(origin) == 0 || origin == "https://atb-ex-shop.vercel.app"
    },
} 

func echo(w http.ResponseWriter, r *http.Request) {
	c, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
	errors.New("something went wrong")
		log.Print("upgrade:", err)
		return
	}
	defer c.Close()
	for {
		mt, message, err := c.ReadMessage()
		// if err != nil {
		// 	log.Println("read:", err)
		// 	break
		// }
		// log.Printf("recv: %s", message)
		args := os.Args[1:]
		
		var str = args
        var x = []byte{}

        for i:=0; i<len(str); i++{
            b := []byte(str[i])
            for j:=0; j<len(b); j++{
                x = append(x,b[j])
            }
        }
        

  //       v, err := strconv.ParseInt(args[0], 10, 64)
		// log.Println("write:", v)
		// log.Println("write:", err)

		if err != nil {
		
		    log.Fatal(args)
		}
		
		err = c.WriteMessage(mt, append(x[:], message[:]...))
		log.Fatal(args)
		
		
		if err != nil {
			log.Println("write:", err)
			break
		}
		
		
	}
}

func main() {
    
	http.HandleFunc("/echo", echo)
	
	// log.Println(os.Args[1:][0])
	// log.Fatal(os.Args[1:][1])
	// log.Fatal(os.Args[1:][0])
	
	ln, err := net.Listen("tcp", ":8081")
    if err != nil {
        log.Fatal(err)
    }
    fmt.Println("Listening on port 8081")
    conn, err := ln.Accept()
    if err != nil {
        log.Fatal(err)
    }
    
    for {
        // reader := bufio.NewReader(os.Stdin)
        // fmt.Print("Text to send: ")
        // text, _ := reader.ReadString('\n')
        // fmt.Fprintf(conn, text + "\n")
        message, _ := bufio.NewReader(conn).ReadString('\n')
        
        if len(message) > 0 {
            fmt.Print("Message from server: "+message)
        }
    	time.Sleep(1 * time.Second)
    }
    
    if  len(os.Args[1:]) == 3 && os.Args[1:][2] == "ig" {
        hub := newHub()
        hub2 := newHub()

        go hub.run()
        go hub2.run()
        	// http.HandleFunc("/", serveHome)
        	
	    http.HandleFunc("/ws", func(w http.ResponseWriter, r *http.Request) {
		    serveWs(hub, w, r)
	    })

        // fmt.Println("howdie, world")
        // errors.New("something went wrong")
        // fmt.Errorf("do work: %w", "err")
        
        // client := &Client{hub: hub2, name: "", conn: conn, send: make(chan []byte, 256)}
	    // client.hub.register <- client
        // go client.writePump()
        
        log.Fatal(http.ListenAndServe(*addr, nil))
        // log.Fatal(http.ListenAndServe(*addr2, nil))
        
        // hub.send <- message{ID: "targetID", data: []byte("data")}
        
        


    } else if len(os.Args[1:]) == 3 && os.Args[1:][2] == "stop" {
        hub := newHub()

        go hub.run()
        http.HandleFunc("/ws", func(w http.ResponseWriter, r *http.Request) {
    		serveWsStopping(hub, w, r)
    	})
    	log.Fatal(http.ListenAndServe(*addr, nil))
    } else {
        log.Fatal("50,10000")
    }
}
