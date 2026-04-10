import apiClient from "@/api/apiClient";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {};
interface Item {
  id: string;
  name: string;
  description: string;
  stock: number;
  price: number;
}

const LIMIT = 20;

const ItemList = (props: Props) => {
  const [items, setItems] = React.useState<Item[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const searchTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const fetchItems = async (
    nextPage: number,
    searchTerm: string,
    replace: boolean,
  ) => {
    if (nextPage === 1) setLoading(true);
    else setLoadingMore(true);

    try {
      const response = await apiClient(
        `/items?page=${nextPage}&limit=${LIMIT}&search=${encodeURIComponent(searchTerm)}`,
        {},
      );
      if (response?.data) {
        setItems((prev) =>
          replace ? response.data : [...prev, ...response.data],
        );
        setHasMore(response.data.length === LIMIT);
        setPage(nextPage);
      }
    } catch (error) {
      alert("An error occurred while fetching items. Please try again.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchItems(1, search, true);
    }, []),
  );

  const handleSearch = (text: string) => {
    setSearch(text);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      fetchItems(1, text, true);
    }, 400);
  };

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchItems(page + 1, search, false);
    }
  };

  const handleViewBarcode = (itemId: string) => {
    router.push({ pathname: "/item/[id]", params: { id: itemId } });
  };

  return (
    <LinearGradient
      colors={["#4c669f", "#3b5998", "#192f6a"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <TextInput
          value={search}
          onChangeText={handleSearch}
          placeholder="Search items..."
          placeholderTextColor="#aaa"
          style={{
            margin: 10,
            padding: 10,
            backgroundColor: "white",
            borderRadius: 8,
          }}
        />
        {loading ? (
          <LinearGradient
            colors={["#4c669f", "#3b5998", "#192f6a"]}
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={{ color: "white", fontSize: 18 }}>
              Loading items...
            </Text>
          </LinearGradient>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.3}
            ListEmptyComponent={
              <Text
                style={{
                  color: "white",
                  fontSize: 18,
                  textAlign: "center",
                  marginTop: 20,
                }}
              >
                No items found.
              </Text>
            }
            ListFooterComponent={
              loadingMore ? (
                <ActivityIndicator color="white" style={{ margin: 16 }} />
              ) : null
            }
            renderItem={({ item }) => (
              <View
                style={{
                  backgroundColor: "white",
                  margin: 10,
                  padding: 10,
                  borderRadius: 8,
                  flexDirection: "row",
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                    {item.name}
                  </Text>
                  <Text>{item.description}</Text>
                  <Text>Stock: {item.stock}</Text>
                  <Text>Price: ${item.price}</Text>
                </View>
                <View style={{ justifyContent: "center" }}>
                  <TouchableOpacity onPress={() => handleViewBarcode(item.id)}>
                    <Text style={{ color: "#007bff", marginTop: 10 }}>
                      View Barcode
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ItemList;
