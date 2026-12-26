# atb
automated teller bus (atb) is a streamable way to distribute cash from a folder on a usb to a frontend running app. likes: carry ur data.

## flow
1. frontend site w/ websocket
2. connects to a `go` process using `Gorilla Websocket`
3. go process run by a node program with passed in decrypted data
4. reads a `js` file with a generator of data signatures
5. data signatures are made of [bas](github.com/moskalyk/bas)

## glossary
- `generator fungible tokens (gft)`: files that represent a js generator of data that is read and writeable
- `fileable cash`: cash is decremented from a location and transfered as a file to another
- `pay on refresh`: cash is distributed on a page load, or, refresh
- `errorable loop`: a looping function that proceeds at the catch of an error
- `eval again`: use of eval in an obtuse way
- `goable`: code that can benefit from the `go` packages ecosystem
- `exhaustable cash source`: server ends on no cash rendering an error client side
- `file operators`: performing math on files that are gfts

# TODO$
- [x] create a way to build the server with the faucet functionality so that a gft file gets updated with data signatures
- [x] make the secure storage of passwords from a file located on a usb, carryable
- [x] web wallet streaming example with updating [frontend](https://github.com/zod239/atb-ex-client) value as a continuous amount
- [ ] create a way to store history of microdata from peer to peer on transfer, and a way to settle from atb faucet
- [ ] rewindowed gft stream from faucet so that the time can be updated and does not breach a threshold of micropayments
- [ ] use threshold signatures to hold data for a file from partial amounts amongst 2 or so of 3 herd
- [x] dockerized running the code with docker-compose in various services and Dockerfile creations

## how to run
1. generate data in wallet file: `$ npx tsx cli.js 1 10`
2. update allowed origins and run backend: `$ npx tsx index.js`
3. go to [client](https://atb-ex-shop.vercel.app/)
3. go to browser, select buy and start stream, wait till # in file runs out and recieves an error

## work in progress
ports mapping does not work with docker-compose, so a fallback to docker run.

```
$ sudo docker build -t web-1 js_script/ && sudo docker run -e PORT_RUNNING=8080 --network host -it web-1
```

example flow: ui -> (go - js) -> (go + js)

### go microtask list
- [x] json parsing
- [x] p2p message sending
- [x] stopping code running from reading message
- [ ] cleaned go code and running in a goroutine
- [ ] send `to`, `from` and `amount` back to javascript in error for file writing
- [ ] build cli and rig extension with faucet re-window settlement from files to new file saved with no wait. ingest all, then output many.

### threshold planning list
- [ ] send and decrypt next hop in chain
- [ ] when end of chain, get message and send to original
- [ ] onion chain the message from 3 peers (p1 -> p2 -> p3 -> p0)
- [ ] send to other peer with new history microdata
