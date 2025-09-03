class Node:
    def __init__(self, key, data):
        self.key = key
        self.data = data
        self.next = None
        self.prev = None
        
class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.map = {}
        self.head = Node(0, 0)
        self.tail = Node(0, 0)
        self.head.next = self.tail
        self.tail.prev = self.head

    def _addNode(self, node):
      node.prev = self.head
      node.next = self.head.next
      self.head.next.prev = node
      self.head.next = node
      
    def _removeNode(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev
        
    def _moveToHead(self,node):
        self._removeNode(node)
        self._addNode(node)
    
    def _popTail(self):
        lru = self.tail.prev
        self._removeNode(lru)
        return lru
    
    def get(self, key):
        if key not in self.map:
            return -1
            
        node = self.map[key]
        self._moveToHead(node)
        return node.data
        
    def put(self, key, value):
        if key in self.map:
            node = self.map[key]
            node.data = value
            self._moveToHead(node)
        else:
            newNode = Node(key, value)
            self.map[key] = newNode
            self._addNode(newNode)
            
            if(len(self.map) > self.capacity):
                lru = self._popTail()
                del self.map[lru.key]
        
# call LRU function below
cache = LRUCache(2)
cache.put(1, "Hello")
cache.put(2, "Shubham")

print(cache.get(2))